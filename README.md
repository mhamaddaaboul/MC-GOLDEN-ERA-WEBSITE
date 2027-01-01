# MC Golden Era

MC Golden Era is a React website celebrating Minecraft creators and series from the Minecraft Golden Era. Phase 2 adds a Node.js/Express backend and a MySQL database so creator content and contact messages can be stored and managed.

## Project structure

The frontend and backend are two separate folders inside one GitHub repository. They can be opened in two separate VS Code windows.

```
MC-GOLDEN-ERA-WEBSITE/
  public/                 React public files and images
  src/                    React frontend
    component/            Page and feature components
    styles/               CSS styles
  server/                 Backend only
    config.js             MySQL connection
    database.sql          Database, tables and starter content
    server.js             Express routes
    package.json          Backend packages
    README.md             Backend setup instructions
  package.json             Frontend packages
  README.md
  GROUP_CONTRIBUTION_TEMPLATE.md
  render.yaml              Render backend service blueprint
```

## Technologies and class patterns

- React components, props, `useState`, `useEffect`, JSX and React Router.
- CSS, Flexbox, Grid, responsive media queries and CSS animations.
- Node.js, Express and CORS.
- MySQL/MariaDB with `mysql.createConnection()` and `db.query()`.
- SQL tables, primary keys, foreign keys, SELECT, INSERT, UPDATE, DELETE and JOIN.
- Frontend/backend communication with `fetch()`, JSON, `req.body` and `res.json()`.
- Git and GitHub.

The frontend uses `fetch()` and the React state patterns from the CSCI426 examples. The backend uses Express routes and MySQL queries. MySQL is one of the two database options explicitly permitted by the Phase 2 instructions.

## Features

### Public visitor
- Browse the home page, About, Features and Contact pages.
- Visit the four creator pages: Ssundee, Sam Gladiator, Aphmau and Stampy.
- Browse creator and series records loaded from MySQL.
- Open featured videos and creator channels.
- Submit a contact message; it is stored in MySQL.

### Member
- Sign up with a name, email and password.
- Log in using the registered email and password.
- Access the member account page.
- Browse the community archive.

### Administrator
- View counts for members, creators, series and new contact messages.
- Create, read, update and delete creators.
- Create, read, update and delete series.
- View members and update member/admin roles.
- View, update the status of, and delete contact messages.

New accounts are assigned the `member` role by the backend. Only an existing admin record can access administrator routes.

## Local setup

### 1. Frontend

Open a terminal in the main repository folder (the folder containing the root `package.json`):

```bash
npm install
npm start
```

The React website runs at `http://localhost:3000`.

### 2. Backend and database

Start Apache and MySQL in XAMPP. Open phpMyAdmin at `http://localhost/phpmyadmin` and import `server/database.sql`. The script creates `mc_golden_era_db`, its four tables, the relationships, four creators and eight series.

Open a second VS Code window and open the `server` folder. In its terminal run:

```bash
npm install
npm start
```

The API runs at `http://localhost:5000`.

Test:
- `http://localhost:5000/`
- `http://localhost:5000/health`
- `http://localhost:5000/creators`
- `http://localhost:5000/series`

See [server/README.md](server/README.md) for the database import, default MySQL connection, administrator setup and endpoint list.

## Local administrator demonstration account

The project owner receives a separate local-only SQL file to create the requested demonstration account. The password is deliberately not committed into this public repository. Import that local SQL file through phpMyAdmin after `database.sql` has been imported.

Use this account only for local coursework testing. The current class-style authentication keeps the password in the MySQL table and in React memory while the user is signed in; it is not suitable for real public accounts.

## Database design

| Table | Purpose |
|---|---|
| `users` | Registered users and their member/admin role |
| `creators` | Minecraft creator records |
| `series` | Series records linked to creators |
| `contact_messages` | Contact form submissions |

The main one-to-many relationship is `creators.CreatorID` to `series.CreatorID`. A creator can have multiple series. Contact messages may optionally be associated with a user.

## Screenshots

Phase 1 screenshots currently stored in the repository:
- [Home](docs/screenshots/home.jpg)
- [Features](docs/screenshots/features.jpg)
- [Contact](docs/screenshots/contact.jpg)
- [Ssundee](docs/screenshots/ssundee.jpg)
- [Sam](docs/screenshots/sam.jpg)
- [Aphmau](docs/screenshots/aphmau.png)
- [Stampy](docs/screenshots/stampy.jpg)

For the final Phase 2 report, replace/add screenshots showing the redesigned home page, community archive, signup/login, member account, admin dashboard and CRUD changes after testing the final branch.

## GitHub Pages and backend hosting

The frontend workflow builds the React project and deploys it to GitHub Pages when the `main` branch is updated. Merge the reviewed redesign/Phase 2 pull request into `main` only when ready to publish.

Before the GitHub Pages build, add a repository Actions variable named `REACT_APP_API_URL` containing the public backend URL, ending in no slash (for example, `https://YOUR-API.onrender.com`). Do not leave the live frontend pointed at localhost.

The backend can be deployed to Render using the root `render.yaml`. MySQL must be reachable from Render. XAMPP's local `localhost` database is not accessible to a hosted service, so provide an external MySQL database and set `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` and `DB_PORT` in the Render service environment. Never commit real database credentials.

## Project report and group contribution\n\nA Phase 2 report outline is available at [docs/PHASE2_REPORT_TEMPLATE.md](docs/PHASE2_REPORT_TEMPLATE.md). Complete the screenshots and deployed URLs after final testing. Use [GROUP_CONTRIBUTION_TEMPLATE.md](GROUP_CONTRIBUTION_TEMPLATE.md) for the required contribution statement.\n\n## Phase 2 submission checklist

- [x] Node.js backend using Express.
- [x] Database CRUD routes for creators and series.
- [x] Signup and login.
- [x] Role-based access control for administrator routes.
- [x] Two related database entities (creators and series), plus users and contact messages.
- [x] Backend input validation and error handling.
- [x] Git repository and commit history.
- [x] README setup documentation and existing UI screenshots.
- [ ] Final new screenshots from the redesigned Phase 2 website.
- [ ] Deploy the frontend to GitHub Pages and verify the live URL.
- [ ] Deploy the backend to Render/Railway and connect it to a hosted MySQL database.
- [ ] Update and submit the Phase 2 project report PDF.
- [ ] Complete and submit the group contribution statement (use the template in this repository).

## Classroom implementation note

To stay within the supplied class patterns, the current version uses simple database password comparison and verifies administrator requests against the users table using the logged-in user ID and password. This is for a controlled coursework demonstration only. It does not provide production-grade password storage or session security. Do not use the demonstration password or real personal accounts on a public deployment.

This is a student fan-made educational project and is not affiliated with the featured creators or Mojang.
