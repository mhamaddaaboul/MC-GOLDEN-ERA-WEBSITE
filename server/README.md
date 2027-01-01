# MC Golden Era API
Node.js 20+, Express, PostgreSQL, JWT, bcryptjs and Zod.

## Local setup
1. Install PostgreSQL and create database `mc_golden_era`.
2. Copy `.env.example` to `.env`; set DATABASE_URL, a random JWT_SECRET (32+ chars), and CLIENT_ORIGIN=http://localhost:3000.
3. From this directory run `npm install`, `npm run db:migrate`, `npm run db:seed`, then `npm run dev`.
4. To bootstrap the first administrator, configure SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD (12+ chars) only in your private .env before seed. Signup always creates a member.
5. Never commit .env or real credentials.

## Endpoints
- GET /api/health
- POST /api/auth/signup, POST /api/auth/login
- GET /api/creators, GET /api/creators/:id; admin: POST/PUT/DELETE /api/creators
- GET /api/series, GET /api/series/:id; admin: POST/PUT/DELETE /api/series
- POST /api/contact; admin: GET /api/contact, PATCH /api/contact/:id/status, DELETE /api/contact/:id
- GET /api/comments/series/:seriesId; authenticated POST /api/comments/series/:seriesId; owner/admin DELETE /api/comments/:id
- Admin: GET /api/admin/overview, GET /api/admin/users, PATCH /api/admin/users/:id/role
Use Authorization: Bearer <JWT> for protected endpoints.

## Database relationships
A creator has many series; users have many comments; each comment references a series and user; contact messages may optionally reference a user. Foreign keys and indexes are in src/schema.sql.

## Render
Deploy server/ as a Node web service using render.yaml. Create a PostgreSQL database and set DATABASE_URL, JWT_SECRET, and CLIENT_ORIGIN to your deployed Pages URL. Run `npm run db:migrate` and `npm run db:seed` from Render Shell after first deploy. GitHub Pages is for static frontend only; Node API runs on Render.
