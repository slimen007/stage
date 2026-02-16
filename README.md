# STAGIERE — Internship Management Platform

A full-stack web platform for managing internships between **Students (Interns)**, **Companies**, and **Administrators**.

## Tech stack

- **Backend:** Node.js, Express, PostgreSQL (or MySQL via Sequelize), Sequelize ORM, JWT, bcrypt, Multer
- **Frontend:** React (Vite), React Router, Axios, Material UI (dark theme), Recharts

## Quick start

### 1. Backend

```bash
cd stagiere-backend
cp .env.example .env   # or create .env with required variables
npm install
npm run dev
```

**Required `.env` variables:**

- `PORT` (default 5000)
- `JWT_SECRET` — secret for signing tokens
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` — database (PostgreSQL by default; see `config/db.js` for dialect)
- Optional: `ADMIN_EMAIL`, `ADMIN_PASSWORD` — default admin (default: admin@stagiere.com / Admin@12345)

API runs at `http://localhost:5000`. Default admin is created on first start if not present.

### 2. Frontend

```bash
cd stagiere-frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Log in with the default admin or register as Intern/Company.

## Features

- **Auth:** Login, Register (Intern/Company), JWT, role-based routes
- **Dashboard:** Role-specific stats (users, companies, internships, attendance rate, reports, evaluations)
- **Admin:** Users, Companies (with approval), Internships, Analytics (charts)
- **Company:** Publish offers, manage internships, review reports, evaluate interns
- **Intern:** Search offers, check-in attendance, submit weekly reports, upload documents, view evaluations
- **Documents:** Upload (PDF/images), approve/reject
- **Analytics:** Internships per company, by status, attendance rate, evaluation averages

## Project structure

- `stagiere-backend/src`: `app.js`, `server.js`, `config/`, `controllers/`, `models/`, `routes/`, `middleware/`, `seed/`
- `stagiere-frontend/src`: `api/`, `auth/`, `components/`, `pages/` (admin, intern, supervisor), `theme/`

## Database

Uses **PostgreSQL** by default (`pg`). For MySQL, install `mysql2`, set dialect in `config/db.js`, and adjust types (e.g. `BIGINT.UNSIGNED`, `ENUM`) as needed for MySQL.

---

**STAGIERE** — production-ready internship management.
