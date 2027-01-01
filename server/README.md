# MC Golden Era Backend

This backend follows the Node.js, Express, CORS, MySQL and `db.query()` examples supplied from CSCI426 class.

## Project files
- `server.js`: Express API routes.
- `config.js`: MySQL connection (same `mysql.createConnection()` pattern used in class).
- `database.sql`: complete database script: database, four tables, relationships, four creator records and eight series records.
- `package.json`: packages needed by the backend.

## Step 1 - Import the database
1. Open XAMPP Control Panel.
2. Click **Start** next to **Apache** and **MySQL**.
3. Click **Admin** next to MySQL, or open `http://localhost/phpmyadmin`.
4. In phpMyAdmin, select the **Import** tab from the top menu. You do not need to create a database first.
5. Click **Choose File** and select this file: `server/database.sql`.
6. Scroll down and click **Import** or **Go**.
7. When phpMyAdmin reports that the import was successful, look in the left sidebar for `mc_golden_era_db`.

The SQL file creates the database automatically. It also creates the tables and inserts the initial creator/series data. It is safe to import again because the tables use `IF NOT EXISTS` and the starter records use unique keys.

## Step 2 - Check the MySQL connection
Open `config.js`. Its initial settings follow the class example:
- host: `localhost`
- user: `root`
- password: `""` (blank)
- database: `mc_golden_era_db`

If your local MySQL root account has a password, put that password in `config.js`. Do not change the database name.

## Step 3 - Start the backend
Open a terminal in this `server` folder and run:

```bash
npm install
npm start
```

Expected terminal messages:
- `Connected to the MySQL database.`
- `Connected to the backend on port 5000.`

Keep this terminal open while using the website.

## Step 4 - Start the frontend
In a separate VS Code window, open the main project folder (the folder that contains `src`, `public`, and the frontend `package.json`). In that window's terminal run:

```bash
npm install
npm start
```

The frontend runs at `http://localhost:3000` and sends Axios requests to the backend at `http://localhost:5000`.

## Step 5 - Create your administrator account
1. Open the website and use **Sign up** to create your account.
2. In phpMyAdmin, open the `mc_golden_era_db` database and click the `users` table. Check that your account appears.
3. Open the SQL tab and run the following statement, replacing the email with the one you registered:

```sql
UPDATE users
SET Role = 'admin'
WHERE Email = 'YOUR_EMAIL';
```

4. Log out of the website and log in again. Your account will open the administrator dashboard.

New registrations are automatically assigned the `member` role.

## Database design
- `users`: website accounts and member/admin roles.
- `creators`: Minecraft creator records.
- `series`: Minecraft series, each linked to one creator by `CreatorID`.
- `contact_messages`: messages sent through the Contact page.

The main one-to-many relationship is `creators.CreatorID` to `series.CreatorID`. A creator can have multiple series. Deleting a creator also deletes its series through the foreign key rule.

## Test the backend
With the backend running, open:
- `http://localhost:5000/creators`
- `http://localhost:5000/series`

Both addresses should show JSON records from MySQL.

## Important classroom-project note
This implementation intentionally follows the simple login/database pattern in the supplied class example. Passwords are stored as plain text and the local role check uses a user ID header, so this setup is only for a controlled classroom demonstration with test accounts. It must not be used as a public production login system without stronger password storage and sessions.

The frontend and backend are two separate folders and can be opened in two separate VS Code windows. They remain in the same GitHub repository.
