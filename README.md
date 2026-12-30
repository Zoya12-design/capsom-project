# DeadlinePilot

**Plan Smarter. Meet Every Deadline.**

DeadlinePilot is a full-stack academic productivity platform for university students. It combines course and task management, deadline tracking, progress insights and an AI-assisted study planner in one workspace.

## Features

- Student registration and login with bcrypt password hashing and JWT sessions.
- Private, user-scoped course and task data.
- Create and track assignments, quizzes, exams, projects and reading tasks.
- Priorities, due dates, course associations and completion tracking.
- Dashboard with pending/completed counts, upcoming deadlines and completion progress.
- Study planner view and AI Study Planner Agent.
- OpenRouter integration for generated study plans, with a built-in fallback when no AI key is configured.
- Responsive interface and sample-data preview mode.

## Technology

- Frontend: React, Vite, React Router, Lucide icons and custom responsive CSS.
- Backend: Node.js, Express, PostgreSQL, JWT, bcryptjs and Zod validation.
- AI: OpenRouter Chat Completions API (optional).
- Deployment-ready as separate frontend and backend services.

## Portfolio website

A separate React + Vite portfolio is included in `portfolio/`. Start it with:

```bash
npm install --prefix portfolio
npm run dev:portfolio
```

Build it with `npm run build:portfolio`. The portfolio includes an about section, skills, education, project cards, category filters and professional links. Review all project descriptions and replace any outdated details before submission.

## Local setup

Requirements: Node.js 20+ and PostgreSQL 14+.

1. Clone the repository and install dependencies:

```bash
git clone https://github.com/Zoya12-design/capsom-project.git
cd capsom-project
npm install
npm install --prefix server
npm install --prefix client
```

2. Create a PostgreSQL database (for example, `deadlinepilot`).

3. Copy `.env.example` to `server/.env` and configure:

```env
PORT=4000
CLIENT_URL=http://localhost:5173
JWT_SECRET=use-a-long-random-secret
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/deadlinepilot
OPENROUTER_API_KEY=
OPENROUTER_MODEL=openai/gpt-4o-mini
```

Keep secrets out of Git. The server creates the required tables at startup. The reference schema is also available in `server/schema.sql`.

4. Start the application from the repository root:

```bash
npm run dev
```

Frontend: http://localhost:5173  
API health check: http://localhost:4000/api/health

## API overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Create student account |
| POST | /api/auth/login | Sign in |
| GET | /api/me | Current account |
| GET, POST | /api/courses | List or create courses |
| DELETE | /api/courses/:id | Delete owned course |
| GET, POST | /api/tasks | List or create tasks |
| PATCH | /api/tasks/:id | Update task status or priority |
| DELETE | /api/tasks/:id | Delete owned task |
| POST | /api/agent/plan | Generate a study plan |

Protected endpoints require `Authorization: Bearer <token>`.

## Deployment

- Deploy `server` as a Node web service and set `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`, and optional OpenRouter variables.
- Deploy `client` as a Vite static site. Set `VITE_API_URL` to the deployed backend URL and build with `npm run build` from the client directory.
- Use a managed PostgreSQL provider such as Neon or Supabase. Enable SSL and restrict database credentials.

## Security notes

Passwords are hashed with bcrypt. Protected queries are scoped to the authenticated user. Input is validated on the API, Helmet adds common HTTP security headers, and API requests are rate-limited. Use a strong unique JWT secret and HTTPS in production.

## Current scope

The first release includes core student workflows and one AI planning agent. Email delivery, recurring notification scheduling, admin management screens, calendar sync and advanced analytics can be added in subsequent iterations. The dashboard preview uses sample data until a student signs in.
