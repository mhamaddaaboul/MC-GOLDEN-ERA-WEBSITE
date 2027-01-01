require("dotenv").config();
const bcrypt=require("bcryptjs"),{Pool}=require("pg");
if(!process.env.DATABASE_URL)throw new Error("DATABASE_URL is required");
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==="true"?{rejectUnauthorized:false}:false});
const creators=[
["ssundee","Ssundee","Minecraft chaos, challenges, and unforgettable series.","A creator known for energetic Minecraft videos, challenges, and group adventures.","https://www.youtube.com/@SSundee/videos","/images/Ssundeepf.jpg"],
["sam","Sam Gladiator","Stories and adventures from the Minecraft community.","A creator featured in the MC Golden Era collection of Minecraft creators.","https://www.youtube.com/@SamGladiator/videos","/images/sampf.jpg"],
["aphmau","Aphmau","Characters, roleplay, and Minecraft stories.","A creator known for Minecraft roleplay, characters, and storytelling series.","https://www.youtube.com/@Aphmau/videos","/images/aphpf.jpeg"],
["stampy","Stampy","A colorful world of Minecraft adventures.","A creator whose Minecraft videos and worlds became memorable for many viewers.","https://www.youtube.com/@stampylongnose/videos","/images/stampypf.jpg"]];
(async()=>{const c=await pool.connect();try{await c.query("BEGIN");for(const row of creators)await c.query(`INSERT INTO creators(slug,name,tagline,bio,channel_url,image_path) VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT(slug) DO UPDATE SET name=EXCLUDED.name,tagline=EXCLUDED.tagline,bio=EXCLUDED.bio,channel_url=EXCLUDED.channel_url,image_path=EXCLUDED.image_path,updated_at=NOW()`,row);
if(process.env.SEED_ADMIN_EMAIL&&process.env.SEED_ADMIN_PASSWORD){if(process.env.SEED_ADMIN_PASSWORD.length<12)throw new Error("SEED_ADMIN_PASSWORD must be at least 12 characters.");const hash=await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD,12);await c.query("INSERT INTO users(name,email,password_hash,role) VALUES('Site Administrator',$1,$2,'admin') ON CONFLICT(email) DO NOTHING",[process.env.SEED_ADMIN_EMAIL.toLowerCase(),hash]);}
await c.query("COMMIT");console.log("Creator seed complete.");}catch(e){await c.query("ROLLBACK");throw e;}finally{c.release();await pool.end();}})().catch(e=>{console.error(e.message);process.exitCode=1;});
