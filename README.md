# MC Golden Era

A React fan/community site celebrating Minecraft creators and series. Phase 2 adds a Node.js REST API and PostgreSQL database for member accounts, a content archive, comments, and contact messages.

## Phase 2 features
- Node.js 20+ / Express API and health endpoint.
- PostgreSQL relational database: users, creators, series, comments, contact_messages.
- Signup/login with bcrypt password hashing and JWT.
- Role-based access: member and admin (signup never creates administrators).
- Full administrator CRUD for creators and series.
- Community comments, owner/admin deletion, persistent contact form and admin inbox.
- Admin dashboard with metrics, user role management and message status handling.
- Zod validation, safe SQL parameterization, centralized errors, Helmet, CORS, and rate limiting.

## Stack
React, React Router, JavaScript, CSS; Node.js, Express, PostgreSQL, pg, bcryptjs, jsonwebtoken, Zod.
GitHub Pages is the static frontend host. Render runs the Node API and PostgreSQL.

## Frontend local setup
```bash
npm install
```
Create root `.env`: `REACT_APP_API_URL=http://localhost:5000/api`
Run `npm start` (http://localhost:3000).

## Backend local setup
Create PostgreSQL database `mc_golden_era`. Then:
```bash
cd server
npm install
```
Copy `.env.example` to `.env`; configure DATABASE_URL, JWT_SECRET (32+ random characters), CLIENT_ORIGIN=http://localhost:3000 and optional DATABASE_SSL. Then run:
```bash
npm run db:migrate
npm run db:seed
npm run dev
```
For first admin bootstrap, set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD (12+ characters) in private backend .env before seeding. Never commit secrets.

## Docs
See [server/README.md](server/README.md) for API endpoints, database relationships, and Render setup. Existing Phase 1 screenshots remain in docs/screenshots.

## Deployment
Deploy frontend as a static React build to GitHub Pages. The app uses hash-based routes for static hosting. Set `REACT_APP_API_URL` to your Render API URL before building. Deploy `server/` as a Render web service using the root `render.yaml` Blueprint, provision PostgreSQL, then run migrations and seed commands from Render Shell. Set `CLIENT_ORIGIN` to the deployed frontend origin. GitHub Pages does not run Node.js APIs.

This is a student fan-made educational project and is not affiliated with the featured creators or Mojang.
