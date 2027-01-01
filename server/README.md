# MC Golden Era Backend

This backend follows the CSCI426 classroom examples:
- Node.js
- Express
- CORS
- MySQL
- `db.query()` with SQL queries and `?` placeholders
- GET, POST, PUT, and DELETE routes

## 1. Create the database
1. Start Apache and MySQL in XAMPP.
2. Open phpMyAdmin.
3. Import the file `database.sql` from this folder.
4. The script creates the `mc_golden_era_db` database, its tables, and the creator/series records.

## 2. Check the connection
Open `config.js`. It uses the same connection style shown in class:
- host: localhost
- user: root
- password: empty
- database: mc_golden_era_db

Change the password only if your local MySQL setup uses one.

## 3. Install and start the backend
Open a terminal in this `server` folder and run:
```bash
npm install
npm start
```
The backend runs at `http://localhost:5000`.

Test the API by opening:
- `http://localhost:5000/creators`
- `http://localhost:5000/series`

## 4. Login and administrator role
Sign up from the website. New accounts are members by default.
To make your own account an administrator for the class project, open phpMyAdmin, choose `mc_golden_era_db`, open the SQL tab, and run:
```sql
UPDATE users SET Role = 'admin' WHERE Email = 'YOUR_EMAIL';
```
Replace YOUR_EMAIL with the email you registered.

## Note
This classroom-style example stores the password in the same simple way as the login-table example supplied with the course files. It is for the class demonstration and local testing; before using real public accounts, password hashing and a proper login session should be added.
