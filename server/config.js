import mysql from "mysql";

// Local XAMPP defaults. On Render, set the DB_* environment values in the service settings.
const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "mc_golden_era_db",
  port: Number(process.env.DB_PORT || 3306)
});

export default db;
