import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { pool, initializeDatabase } from "./db.js";

const app = express();
const port = process.env.PORT || 4000;
app.use(helmet());
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173").split(",").map(value => value.trim()).filter(Boolean);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "1mb" }));
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 180 }));
if (process.env.NODE_ENV === "production" && !process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET must be configured in production.");
}
const secret = process.env.JWT_SECRET || "development-only-change-this-secret";

function auth(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  if (!token) return res.status(401).json({ message: "Please sign in to continue." });
  try { req.user = jwt.verify(token, secret); next(); }
  catch { return res.status(401).json({ message: "Your session has expired. Please sign in again." }); }
}
const asyncRoute = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

app.get("/api/health", (req, res) => res.json({ status: "ok", service: "DeadlinePilot API" }));

app.post("/api/auth/register", asyncRoute(async (req, res) => {
  const schema = z.object({ name: z.string().trim().min(2).max(100), email: z.string().email(), password: z.string().min(8).max(100) });
  const data = schema.parse(req.body);
  const hash = await bcrypt.hash(data.password, 12);
  const result = await pool.query("INSERT INTO users(name,email,password_hash) VALUES($1,$2,$3) RETURNING id,name,email,role", [data.name, data.email.toLowerCase(), hash]);
  const user = result.rows[0];
  res.status(201).json({ user, token: jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: "7d" }) });
}));

app.post("/api/auth/login", asyncRoute(async (req, res) => {
  const data = z.object({ email: z.string().email(), password: z.string().min(1) }).parse(req.body);
  const result = await pool.query("SELECT * FROM users WHERE email=$1", [data.email.toLowerCase()]);
  const user = result.rows[0];
  if (!user || !(await bcrypt.compare(data.password, user.password_hash))) return res.status(401).json({ message: "Email or password is incorrect." });
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token: jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: "7d" }) });
}));

app.get("/api/me", auth, asyncRoute(async (req, res) => {
  const r = await pool.query("SELECT id,name,email,role FROM users WHERE id=$1", [req.user.id]);
  res.json({ user: r.rows[0] });
}));

app.get("/api/courses", auth, asyncRoute(async (req, res) => {
  const r = await pool.query("SELECT c.*, COUNT(t.id)::int AS task_count FROM courses c LEFT JOIN tasks t ON t.course_id=c.id AND t.user_id=c.user_id WHERE c.user_id=$1 GROUP BY c.id ORDER BY c.created_at DESC", [req.user.id]);
  res.json(r.rows);
}));
app.post("/api/courses", auth, asyncRoute(async (req, res) => {
  const d = z.object({ name:z.string().trim().min(2).max(120), code:z.string().trim().min(2).max(30), color:z.string().optional() }).parse(req.body);
  const r = await pool.query("INSERT INTO courses(user_id,name,code,color) VALUES($1,$2,$3,$4) RETURNING *", [req.user.id,d.name,d.code,d.color || "#7668f5"]);
  res.status(201).json(r.rows[0]);
}));
app.delete("/api/courses/:id", auth, asyncRoute(async (req,res) => {
  await pool.query("DELETE FROM courses WHERE id=$1 AND user_id=$2",[req.params.id,req.user.id]);
  res.status(204).end();
}));

app.get("/api/tasks", auth, asyncRoute(async (req,res) => {
  const r = await pool.query("SELECT t.*, c.name AS course_name, c.code AS course_code, c.color AS course_color FROM tasks t LEFT JOIN courses c ON c.id=t.course_id AND c.user_id=t.user_id WHERE t.user_id=$1 ORDER BY t.due_date ASC, t.created_at DESC",[req.user.id]);
  res.json(r.rows);
}));
app.post("/api/tasks", auth, asyncRoute(async (req,res) => {
  const d = z.object({ title:z.string().trim().min(2).max(180), description:z.string().max(2000).optional(), type:z.enum(["assignment","quiz","exam","project","reading"]), priority:z.enum(["low","medium","high"]), due_date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/), course_id:z.number().int().positive().nullable().optional() }).parse(req.body);
  if (d.course_id) {
    const c = await pool.query("SELECT id FROM courses WHERE id=$1 AND user_id=$2",[d.course_id,req.user.id]);
    if (!c.rowCount) return res.status(400).json({message:"Choose one of your own courses."});
  }
  const r=await pool.query("INSERT INTO tasks(user_id,course_id,title,description,type,priority,due_date) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *",[req.user.id,d.course_id||null,d.title,d.description||"",d.type,d.priority,d.due_date]);
  res.status(201).json(r.rows[0]);
}));
app.patch("/api/tasks/:id", auth, asyncRoute(async(req,res)=>{
  const schema = z.object({
    title: z.string().trim().min(2).max(180).optional(),
    description: z.string().max(2000).optional(),
    type: z.enum(["assignment","quiz","exam","project","reading"]).optional(),
    priority: z.enum(["low","medium","high"]).optional(),
    status: z.enum(["pending","completed"]).optional(),
    due_date: z.string().regex(/^\\d{4}-\\d{2}-\\d{2}$/).optional(),
    course_id: z.number().int().positive().nullable().optional()
  }).refine(value => Object.keys(value).length > 0, { message: "Provide at least one field to update." });
  const d = schema.parse(req.body);
  if (d.course_id) {
    const course = await pool.query("SELECT id FROM courses WHERE id=$1 AND user_id=$2", [d.course_id, req.user.id]);
    if (!course.rowCount) return res.status(400).json({ message: "Choose one of your own courses." });
  }
  const columns = { title:"title", description:"description", type:"type", priority:"priority", status:"status", due_date:"due_date", course_id:"course_id" };
  const entries = Object.entries(d);
  const values = entries.map(([, value]) => value);
  const assignments = entries.map(([key], index) => columns[key] + "=$" + (index + 1));
  values.push(req.params.id, req.user.id);
  const query = "UPDATE tasks SET " + assignments.join(", ") + " WHERE id=$" + (values.length - 1) + " AND user_id=$" + values.length + " RETURNING *";
  const result = await pool.query(query, values);
  if (!result.rowCount) return res.status(404).json({ message: "Task not found." });
  res.json(result.rows[0]);
}));
app.delete("/api/tasks/:id", auth, asyncRoute(async(req,res)=>{
  const r=await pool.query("DELETE FROM tasks WHERE id=$1 AND user_id=$2",[req.params.id,req.user.id]);
  if(!r.rowCount) return res.status(404).json({message:"Task not found."});
  res.status(204).end();
}));

app.post("/api/agent/plan", auth, asyncRoute(async(req,res)=>{
  const tasks=(await pool.query("SELECT title,type,priority,due_date,status FROM tasks WHERE user_id=$1 AND status='pending' ORDER BY due_date",[req.user.id])).rows;
  if(!tasks.length) return res.json({plan:"You are all caught up. Add a task and I can help organize your study time.",source:"built-in"});
  const prompt="You are DeadlinePilot Study Planner Agent. Create a realistic, encouraging study plan for a university student from these JSON tasks. Prioritize nearest deadlines and high priority work. Return concise day-by-day bullet points, include short breaks, never claim calendar events were saved. Tasks: "+JSON.stringify(tasks);
  if(process.env.OPENROUTER_API_KEY){
    try {
      const response=await fetch("https://openrouter.ai/api/v1/chat/completions",{method:"POST",headers:{"Authorization":"Bearer "+process.env.OPENROUTER_API_KEY,"Content-Type":"application/json","HTTP-Referer":process.env.CLIENT_URL||"http://localhost:5173","X-Title":"DeadlinePilot"},body:JSON.stringify({model:process.env.OPENROUTER_MODEL||"openai/gpt-4o-mini",messages:[{role:"user",content:prompt}],temperature:0.4})});
      const body=await response.json();
      if(response.ok) return res.json({plan:body.choices?.[0]?.message?.content||"I could not generate a plan.",source:"ai-agent"});
    } catch {}
  }
  const plan=tasks.slice(0,7).map((t,i)=>`Day ${i+1}: ${t.title} — focus on this ${t.type} (${t.priority} priority), then take a 10-minute break.`).join("\n");
  res.json({plan:"Suggested focus plan (built-in fallback):\n"+plan+"\n\nAdd an OpenRouter API key to enable personalized AI-generated guidance.",source:"built-in"});
}));

app.use((err,req,res,next)=>{
  if(err instanceof z.ZodError) return res.status(400).json({message:err.issues[0]?.message||"Please check your input."});
  if(err.code==="23505") return res.status(409).json({message:"An account with this email already exists."});
  console.error(err);
  res.status(500).json({message:"Something went wrong. Please try again."});
});

initializeDatabase().then(()=>app.listen(port,()=>console.log(`DeadlinePilot API running on port ${port}`))).catch(err=>{console.error("Database initialization failed:",err.message);process.exit(1);});
