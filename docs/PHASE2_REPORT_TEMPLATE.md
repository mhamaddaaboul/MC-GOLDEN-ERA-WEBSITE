# MC Golden Era — Phase 2 Project Report

> **Report template:** update the student/group details and replace the screenshot placeholders with fresh captures of the final tested Phase 2 application before exporting this document as PDF.

## 1. Project overview

MC Golden Era is a fan-made website celebrating Minecraft creators and memorable series. Phase 1 delivered the React frontend, responsive page layouts, creator pages and video links. Phase 2 adds a Node.js backend and MySQL database so creator information, series and contact messages can be stored and managed.

## 2. Technologies used

- ReactJS, JavaScript, JSX and React Router.
- CSS, Flexbox, Grid, media queries and CSS animations.
- Node.js, Express and CORS.
- MySQL / MariaDB.
- The `mysql` package with `mysql.createConnection()` and `db.query()`.
- SQL tables, primary keys, foreign keys, SELECT, INSERT, UPDATE, DELETE and JOIN.
- The browser `fetch()` method and JSON request/response data.
- Git and GitHub.

The frontend/backend request flow follows the CSCI426 class examples: React sends a request using `fetch()`; Express receives it through a route; the backend reads or updates MySQL; and Express returns JSON to the frontend.

## 3. Main application features

### Visitor features

- Homepage and compact navigation.
- About and Features pages.
- Four creator profiles: Ssundee, Sam Gladiator, Aphmau and Stampy.
- Community archive with featured creators and eight series.
- Contact form that stores messages in the database.

### Member features

- Signup using name, email and password.
- Login using email and password.
- Member account page.
- New accounts are created with the member role.

### Administrator features

- Administrator dashboard with summary counts.
- Create, read, update and delete creator records.
- Create, read, update and delete series records.
- View registered users and change member/admin roles.
- View, update status and delete contact messages.

## 4. Database design

The MySQL database is named `mc_golden_era_db` and contains four tables:

| Table | Purpose |
|---|---|
| users | Registered users and their roles |
| creators | Creator profiles |
| series | Series information |
| contact_messages | Contact form submissions |

The main related-entity relationship is one creator to many series. The `series.CreatorID` foreign key references `creators.CreatorID`. Contact messages can optionally reference a registered user.

The starter database contains four creators and eight series entries that correspond to the existing website content.

## 5. Backend and CRUD implementation

The Express server runs on port 5000 during local development. It uses `cors()` and `express.json()` before the route definitions.

Main routes include:
- Signup and login: `POST /signup`, `POST /login`.
- Creator list and CRUD: `GET /creators`, `POST /creators`, `PUT /creators/:id`, `DELETE /creators/:id`.
- Series list and CRUD: `GET /series`, `POST /series`, `PUT /series/:id`, `DELETE /series/:id`.
- Contact messages: `POST /contact`, `GET /contact`, `PUT /contact/:id/status`, `DELETE /contact/:id`.
- Admin operations: `GET /admin/overview`, `GET /users`, `PUT /users/:id/role`.

The backend uses SQL placeholders (`?`) in `db.query()` statements. Request fields are checked before database operations. Invalid requests return an error response; database failures are handled and returned to the frontend.

## 6. Authentication and role-based access

The signup route creates accounts with the member role. The login route checks the credentials against the users table. The administrator route check reads the user ID and password supplied by the logged-in React state and confirms that the matching database row has the admin role.

**Coursework limitation:** this intentionally uses the simple class-style database comparison. Passwords are stored as plain text and there is no production-grade session or password-hashing mechanism. It is suitable only for local classroom demonstration accounts, not real public users. Do not include real personal passwords in testing.

## 7. Testing

The following local checks have been performed during development:

- The backend started and connected to the local MySQL database.
- `GET /creators` returned the four creator records.
- `GET /series` returned the eight series records.
- GitHub Actions installed frontend and backend packages.
- GitHub Actions checked backend JavaScript syntax.
- GitHub Actions completed the React production build successfully.

Add screenshots of your own final end-to-end local tests here, including signup, login, contact form submission, CRUD and administrator access.

## 8. Screenshots to include

Replace each placeholder with a screenshot captured from the final tested redesign:

1. Homepage and compact Explore navigation.
2. Community archive with creators and series loaded from MySQL.
3. Signup and login forms.
4. Member account page.
5. Administrator dashboard and overview totals.
6. Administrator adding or editing a creator.
7. Administrator adding or editing a series.
8. Contact inbox with a saved message.
9. phpMyAdmin database tables and creator/series records.
10. Successful backend test in the browser.

The repository currently contains Phase 1 UI screenshots in `docs/screenshots/`. Capture new screenshots for the redesigned Phase 2 pages so the report accurately reflects the submitted version.

## 9. Deployment and version control

The React frontend is prepared for GitHub Pages. The Node.js API is prepared for Render using the root `render.yaml`. A hosted backend must connect to a MySQL database reachable from Render; a local XAMPP database cannot be used by the hosted API.

GitHub stores the source code and visible commit history. The redesign is on a separate branch and has not been merged into the original `main` branch.

Add the final GitHub Pages URL and Render API URL after deployment:
- Frontend URL: [add deployed URL]
- Backend URL: [add deployed URL]

## 10. Conclusion and future scope

Phase 2 extends MC Golden Era from a static React fan website into a database-backed web application. The project now supports persistent creator and series content, member registration and login, administrator-only content management, and contact message storage.

Future improvements could include secure password hashing and session management, comment discussions, profile editing, search/filter functionality and additional creator/series content. These enhancements should be implemented only when they align with the course requirements or are approved by the instructor.

## 11. Group contribution statement

Complete and attach `GROUP_CONTRIBUTION_TEMPLATE.md` with the actual participant names, student IDs, work completed and percentages. The percentages must total 100%.
