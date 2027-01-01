require("dotenv").config();
const fs=require("fs"),path=require("path"),{Pool}=require("pg");
if(!process.env.DATABASE_URL)throw new Error("DATABASE_URL is required");
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==="true"?{rejectUnauthorized:false}:false});
(async()=>{try{await pool.query(fs.readFileSync(path.join(__dirname,"schema.sql"),"utf8"));console.log("Database schema applied.");}catch(e){console.error(e.message);process.exitCode=1;}finally{await pool.end();}})();
