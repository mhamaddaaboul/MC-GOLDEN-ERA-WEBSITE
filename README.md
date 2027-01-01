# MC Golden Era

A fan-made React website celebrating Minecraft creators and series from the Minecraft Golden Era.

## Phase 2 project structure

The frontend and backend are kept in separate folders inside the same GitHub repository:

```
MC-GOLDEN-ERA-WEBSITE/
  public/                 Frontend images and files
  src/                    React frontend
  server/                 Node.js backend only
    config.js              MySQL connection
    database.sql           Database and table creation
    server.js              Express API routes
    package.json           Backend packages
    README.md              Backend instructions
  package.json             Frontend packages
```

You can open the main `MC-GOLDEN-ERA-WEBSITE` folder in one VS Code window for the frontend, and open only its `server` folder in a second VS Code window for the backend.

## Technologies used from CSCI426 class examples

- React with `useState` and `useEffect`
- Axios for frontend requests
- Node.js
- Express
- CORS
- MySQL / MariaDB
- SQL tables, primary keys, foreign keys, SELECT, INSERT, UPDATE, DELETE, and JOIN
- Git and GitHub

The backend uses the same general pattern shown in the course examples: `express()`, `app.use(cors())`, `app.use(express.json())`, `db.query()`, and SQL placeholders (`?`).

## Frontend setup

Open a terminal in the main project folder and run:

```bash
npm install
npm start
```

The React website opens at `http://localhost:3000`.

## Backend setup

1. Start Apache and MySQL in XAMPP.
2. Open phpMyAdmin.
3. Import `server/database.sql`.
4. Check `server/config.js`. The default connection is host `localhost`, user `root`, empty password, database `mc_golden_era_db`. Change the password in this file only when your MySQL installation uses a password.
5. Open a second VS Code window and open the `server` folder.
6. Open a terminal in that folder and run:

```bash
npm install
npm start
```

The backend runs at `http://localhost:5000`.

Test these addresses in your browser:
- `http://localhost:5000/creators`
- `http://localhost:5000/series`

## Login and administrator role

Sign up through the website. Every new account is created with the `member` role.

To grant administrator access to your own account for the class project, open phpMyAdmin, choose the `mc_golden_era_db` database, open the SQL tab, and run:

```sql
UPDATE users SET Role = 'admin' WHERE Email = 'YOUR_EMAIL';
```

Replace `YOUR_EMAIL` with the email you used to sign up. Log out and log in again.

## Database relationship

One creator can have many series. The `series.CreatorID` foreign key references `creators.CreatorID`. Users have a `Role` value of `member` or `admin`. Contact form messages are also stored in the database.

## Notes about deployment

The frontend is prepared for GitHub Pages. The Node.js backend must be hosted separately on Render or Railway as required by the assignment. A hosted backend also needs an internet-accessible MySQL database; the local XAMPP database at `localhost` is only for local development. The local connection in `server/config.js` must be changed to the remote database connection when deployment is set up. Do not publish real database passwords.

This is a student fan-made educational project and is not affiliated with the featured creators or Mojang.
