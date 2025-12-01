# QuickTask

**Simple full-stack task manager (frontend + backend)**

QuickTask is a minimal full-stack CRUD app that demonstrates end-to-end ownership: a React frontend talking to an Express + Prisma backend using a SQLite database. The app supports creating, reading, updating, and deleting tasks.

---

## Contents

- `/frontend` — Vite + React application
- `/backend` — Node.js + Express + Prisma + SQLite API
- `/prisma` — Prisma schema (in backend/prisma)

---

## Quick start (development)

1. Start backend
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev

2. Start frontend
cd frontend
npm install
npm run dev
