# DeadlinePilot — Project Proposal

## 1. Project overview

**DeadlinePilot** is a full-stack academic productivity application that helps students organize coursework, monitor deadlines, and plan study time. It brings courses, assignments, quizzes, exams, projects, and study-planning assistance into one workspace.

## 2. Problem statement

University students often manage academic commitments across multiple courses and platforms. Important dates can be scattered across class announcements, learning portals, notes, and messages. This makes it difficult to see which work is urgent, prioritize tasks, and build a realistic study routine.

## 3. Target users

- University and college students managing multiple courses.
- Students who need a single place to track assignments, quizzes, exams, projects, and reading.
- Students who want help prioritizing work and turning deadlines into a practical study plan.

## 4. Proposed solution

DeadlinePilot provides a personal academic workspace. Students can create an account, organize courses, record tasks with due dates and priorities, monitor progress, and request a study plan based on their pending work. The AI planning integration is optional; the application also provides a built-in fallback when no model API key is configured.

## 5. Core user workflow

1. A student registers or signs in.
2. The student creates courses for the current semester.
3. The student records academic tasks and assigns due dates and priorities.
4. The dashboard summarizes pending work, completed tasks, and approaching deadlines.
5. The student updates tasks as work progresses.
6. The Study Planner uses the student's pending tasks to suggest a prioritized plan.
7. The student reviews the suggestions and decides what to do; the application does not silently create calendar events.

## 6. Core features

| Feature | Purpose |
|---|---|
| Account registration and login | Give each student a private workspace |
| Dashboard | Summarize tasks, courses, and completion progress |
| Course management | Organize academic subjects |
| Task management | Create, view, prioritize, complete, and delete tasks |
| Deadline tracking | Sort and surface upcoming academic work |
| Study Planner | Present a practical focus plan from pending tasks |
| AI planning integration | Optionally generate richer study guidance from real task data |
| Preview workspace | Let visitors explore sample data before registering |

## 7. Technology stack

- **Frontend:** React 18, Vite, React Router, Lucide React
- **Backend:** Node.js, Express
- **Database:** PostgreSQL (Neon-compatible) using pg
- **Authentication:** JWT and bcryptjs
- **Validation:** Zod
- **Security middleware:** Helmet, CORS, and express-rate-limit
- **AI integration:** Optional OpenRouter Chat Completions API

## 8. Data and security approach

- Passwords are stored as bcrypt hashes, never as plain text.
- Protected API routes require a signed JWT.
- Database queries for student-owned resources are scoped by the authenticated user ID.
- Request bodies are validated before database writes.
- Secrets and database credentials are supplied through environment variables and must not be committed.
- Production deployment must use HTTPS and a strong, unique JWT secret. The development fallback secret must not be used in production.

## 9. Development approach

The application will be improved incrementally: audit the existing implementation, strengthen API and data boundaries, improve the user experience, add missing workflow capabilities, test the complete student journey, and deploy only after production configuration is verified.

## 10. Current implementation versus planned improvements

The repository currently contains a working React/Vite client, Express API, PostgreSQL initialization, JWT authentication, course and task endpoints, and an initial study-planning endpoint. The portfolio application is also present in the repository.

The following areas require further implementation and verification before final submission: task editing, a real calendar workflow, persistent deadline notifications, stronger production configuration checks, automated tests, deployment verification, and evidence screenshots. These items are planned improvements and should not be represented as completed until they are implemented and tested.

## 11. Expected outcome

A deployed, responsive academic productivity application with a documented setup, secure environment configuration, a real PostgreSQL database, tested end-to-end workflows, and a separate professional portfolio that presents the developer's background and project work.