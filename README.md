# DeadlinePilot

<p align="center">
  <strong>Plan smarter. Stay ahead. Make every deadline count.</strong>
  <br />
  A full-stack academic productivity workspace for students.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Project-Academic%20Productivity-7668f5?style=for-the-badge" alt="Academic productivity" />
  <img src="https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?style=for-the-badge&logo=react&logoColor=20232A" alt="React and Vite" />
  <img src="https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js and Express" />
  <img src="https://img.shields.io/badge/Database-PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
</p>

<p align="center">
  <a href="#-overview">Overview</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-technology-stack">Tech Stack</a> ·
  <a href="#-getting-started">Get Started</a> ·
  <a href="#-api-reference">API</a>
</p>

---

## 🎯 Overview

DeadlinePilot helps university students manage academic work in one place. Organize courses, track assignments and exams, monitor progress, and turn upcoming deadlines into a manageable study plan with the AI Study Planner.

The application includes a **React frontend**, an **Express REST API**, a **PostgreSQL database**, and an optional **OpenRouter-powered planning assistant**. A separate portfolio app is also included in the repository.

## ✨ Features

| Area | What it does |
|---|---|
| **Dashboard** | View pending tasks, completed work, upcoming deadlines, courses, and progress at a glance. |
| **Task management** | Create, prioritize, complete, search, filter, and delete academic tasks. |
| **Course organization** | Keep subjects and their related tasks organized. |
| **Study planner** | Review upcoming commitments and build a more focused study routine. |
| **AI study assistant** | Generate a study plan from academic tasks using OpenRouter, with a built-in fallback when no AI key is configured. |
| **Authentication** | Register and sign in with password hashing and JWT-based sessions. |
| **Preview mode** | Explore the dashboard with sample data before creating an account. |
| **Portfolio app** | A separate React + Vite portfolio project lives in `portfolio/`. |

## 🧭 How It Fits Together

```mermaid
flowchart TD
    A[Student] --> B[React + Vite Client]
    B --> C[Express REST API]
    C --> D[(PostgreSQL / Neon)]
    C --> E[Authentication & Validation]
    C --> F[AI Study Planner]
    F --> G[OpenRouter API - optional]
    F --> H[Built-in fallback plan]
```

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite, React Router, Lucide React |
| Backend | Node.js, Express |
| Database | PostgreSQL, `pg` |
| Authentication | JSON Web Tokens, bcryptjs |
| Validation & security | Zod, Helmet, CORS, express-rate-limit |
| AI integration | OpenRouter Chat Completions API (optional) |
| Portfolio | React, Vite, Lucide React |

## 📁 Repository Structure

```text
capsom-project/
├── client/                 # Main React + Vite application
│   ├── src/
│   ├── index.html
│   └── package.json
├── server/                 # Express API and database layer
│   ├── src/
│   ├── schema.sql
│   └── package.json
├── portfolio/              # Separate portfolio website
│   ├── src/
│   └── package.json
├── .env.example            # Environment variable template
├── .gitignore
├── package.json            # Root scripts
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- A PostgreSQL database (local PostgreSQL or a hosted provider such as Neon)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Zoya12-design/capsom-project.git
cd capsom-project
```

### 2. Install dependencies

Run these commands from the repository root:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

### 3. Configure environment variables

Create a file named `server/.env` using the root `.env.example` as your template.

PowerShell:

```powershell
Copy-Item .env.example server/.env
```

Then open `server/.env` and set your own values:

```env
PORT=4000
CLIENT_URL=http://localhost:5173
JWT_SECRET=replace_with_a_long_random_secret
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
OPENROUTER_API_KEY=
OPENROUTER_MODEL=openai/gpt-4o-mini
```

**Important:** Replace the database URL and JWT secret with your own values. Keep `server/.env` private; never commit credentials or API keys. The server initializes the required database tables when it starts.

OpenRouter is optional. If `OPENROUTER_API_KEY` is blank, the study planner uses its built-in fallback response.

### 4. Start the application

From the repository root:

```bash
npm run dev
```

The root development script starts the API and frontend together.

| Service | Local URL |
|---|---|
| Frontend | http://localhost:5173 |
| API health check | http://localhost:4000/api/health |

You can also start each service in a separate terminal:

```bash
npm run dev --prefix server
npm run dev --prefix client
```

### 5. Build the frontend

```bash
npm run build
```

The production frontend output is generated in `client/dist/`.

## 🔌 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Create a student account |
| `POST` | `/api/auth/login` | Sign in |
| `GET` | `/api/me` | Get the authenticated user |
| `GET` | `/api/courses` | List courses |
| `POST` | `/api/courses` | Create a course |
| `DELETE` | `/api/courses/:id` | Delete a course |
| `GET` | `/api/tasks` | List tasks |
| `POST` | `/api/tasks` | Create a task |
| `PATCH` | `/api/tasks/:id` | Update task details or status |
| `DELETE` | `/api/tasks/:id` | Delete a task |
| `POST` | `/api/agent/plan` | Generate a study plan |

Protected routes require a bearer token:

```http
Authorization: Bearer <your_jwt_token>
```

## 🌐 Portfolio Website

A separate portfolio application is available in `portfolio/`.

```bash
npm install --prefix portfolio
npm run dev:portfolio
```

To create its production build:

```bash
npm run build:portfolio
```

## 🔐 Security Notes

- Passwords are hashed before storage.
- Authenticated API requests use JWT bearer tokens.
- API input is validated with Zod.
- Helmet adds common HTTP security headers.
- Rate limiting is configured for API protection.
- Keep environment files and credentials out of version control.
- Use HTTPS and a strong, unique JWT secret in production.

## 🗺️ Roadmap

Potential next improvements:

- Email and in-app deadline reminders
- Calendar integration
- Recurring tasks and study sessions
- More detailed learning analytics
- Expanded AI planning and task breakdown

## 🤝 Contributing

Suggestions and improvements are welcome. For a substantial change, open an issue first to discuss the proposed update.

## 📄 License

No license has been added yet. All rights are reserved by the repository owner unless a license is added.

---

<p align="center">
  Built to help students spend less time worrying about deadlines and more time making progress.
  <br />
  <strong>DeadlinePilot — Your academic command centre.</strong>
</p>
