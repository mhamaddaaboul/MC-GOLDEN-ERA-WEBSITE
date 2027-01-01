# MC Golden Era Backend

This backend follows the CSCI426 patterns: Node.js, Express, CORS, MySQL, `app.get()`, `app.post()`, `app.put()`, `app.delete()`, `req.body`, `res.json()`, and `db.query()`.

## Files

- `server.js`: the Express API and route definitions.
- `config.js`: the MySQL connection.
- `database.sql`: creates the database, tables, relationships and starter content.
- `package.json`: backend dependencies and `npm start`.

## Database setup

1. Start Apache and MySQL in XAMPP.
2. Open `http://localhost/phpmyadmin`.
3. Select Import.
4. Choose `server/database.sql` from the project.
5. Click Go. The SQL script creates `mc_golden_era_db`, four tables, four creator records and eight series records.
6. Check that the database appears in the phpMyAdmin left sidebar.

The SQL file is safe to import again for the starter creator and series records because it uses `CREATE TABLE IF NOT EXISTS` and unique-key updates. It does not delete your existing member records.

## MySQL connection

Open `config.js`. The local XAMPP defaults are:
- host: `localhost`
- user: `root`
- password: blank
- database: `mc_golden_era_db`
- port: `3306`

If your MySQL root account has a password, add it in `config.js` or set the `DB_PASSWORD` environment value. The connection also accepts `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` and `DB_PORT` for hosted deployment. No `.env` file or dotenv package is used.

## Start the backend

Open this `server` folder in the second VS Code window. In its terminal run:

```bash
npm install
npm start
```

Expected messages:
- `Connected to the MySQL database.`
- `Connected to the backend on port 5000.`

Test:
- `http://localhost:5000/`
- `http://localhost:5000/health`
- `http://localhost:5000/creators`
- `http://localhost:5000/series`

Keep the backend terminal open while the React frontend runs in the other VS Code window.

## Local administrator account

The project owner has a separate local SQL seed file for the requested demo account. Import that file only after the database has been created. It creates:
- Username: `admin`
- Password: `128`
- Role: `admin`

The admin seed is intentionally not committed to GitHub because the password is public-test-only. If a local seed file is unavailable, use the SQL template below in phpMyAdmin's SQL tab and set your own local password:

```sql
USE mc_golden_era_db;
INSERT INTO users (Name, Email, UserPassword, Role)
VALUES ('admin', 'admin@mcgoldenera.local', 'YOUR_LOCAL_PASSWORD', 'admin')
ON DUPLICATE KEY UPDATE
  Name = 'admin',
  UserPassword = 'YOUR_LOCAL_PASSWORD',
  Role = 'admin';
```

Members sign in using their email address. The seeded administrator can sign in using the username `admin`. New registrations always receive the `member` role.

## Routes

| Method | Route | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | Check API and database |
| POST | `/signup` | Public | Create member |
| POST | `/login` | Public | Check member/admin login |
| GET | `/creators` | Public | List creators |
| POST | `/creators` | Admin | Add creator |
| PUT | `/creators/:id` | Admin | Update creator |
| DELETE | `/creators/:id` | Admin | Delete creator |
| GET | `/series` | Public | List series (optional `creatorId` filter) |
| POST | `/series` | Admin | Add series |
| PUT | `/series/:id` | Admin | Update series |
| DELETE | `/series/:id` | Admin | Delete series |
| POST | `/contact` | Public | Save contact message |
| GET | `/contact` | Admin | List contact messages |
| PUT | `/contact/:id/status` | Admin | Change message status |
| DELETE | `/contact/:id` | Admin | Delete contact message |
| GET | `/admin/overview` | Admin | Dashboard totals |
| GET | `/users` | Admin | List members |
| PUT | `/users/:id/role` | Admin | Change member/admin role |

## Database relationships

- A creator can have many series; `series.CreatorID` references `creators.CreatorID`.
- A contact message can optionally reference a user; `contact_messages.UserID` references `users.UserID`.

## Hosting

The root `render.yaml` describes the Node backend service. Render also needs an external MySQL database that is reachable over the internet. Configure the `DB_*` environment values in Render. XAMPP's local database is only for local development.

## Coursework limitation

The simple login comparison and administrator check are deliberately kept to the classroom database-query patterns. Passwords are stored as plain text, and the demonstration password is weak. Use test accounts only. This is not production-ready authentication.
