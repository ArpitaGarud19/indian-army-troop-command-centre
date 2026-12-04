# Indian Army Troop Command Centre — Demo

A Next.js 14 + React + MongoDB administrative task-management prototype. Includes an olive-green responsive dashboard, light/dark themes, 26 NATO phonetic-alphabet unit labels, role-based admin/troop demo sign-in, task creation, status updates, schedule, summary reports and fictional location markers.

> This is an independent demonstration project, not an official Indian Army website or system. It uses fictional sample data and does not implement live troop tracking, deployment mapping, routes or operational planning.

## Requirements
- Node.js 20+
- MongoDB Community Server or MongoDB Atlas

## Run locally
1. Extract the ZIP and open the folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `MONGODB_URI`, `MONGODB_DB` and a strong random `JWT_SECRET`.
5. Start MongoDB locally or use an Atlas connection string.
6. Run `npm run dev` and open http://localhost:3000.

## Demo sign-in
- Admin: `admin@demo.local` / `Demo@12345`
- Troop: select a unit, enter a display name and use `Troop@12345`

Set `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `TROOP_DEMO_PASSWORD` in `.env.local` before sharing or deploying. Replace the demo login mechanism with individually provisioned accounts before real use.

## Main features
- Admin can view all 26 unit labels, create tasks, and update task statuses.
- Troop demo accounts can see and update tasks for their selected unit.
- Task data persists in MongoDB; the UI has sample fallback data if the database is unavailable.
- Light and dark themes.
- Responsive desktop/mobile layout.
- Print-friendly summary report.

## Important production checklist
This starter is a functional demo, not production-ready for sensitive data. Before any real deployment:
- Use a strong unique JWT secret and HTTPS.
- Replace shared demo access codes with individual accounts, secure password hashing, account recovery and MFA.
- Add rate limiting, CSRF protections, audit logs, input validation, monitoring and backups.
- Restrict access by least privilege and review authorization on every API route.
- Do not store classified, sensitive, real-time location or operational military information.
- Obtain all required organizational authorization and security review.
