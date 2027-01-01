require("dotenv").config();
const bcrypt=require("bcryptjs"),{Pool}=require("pg");
if(!process.env.DATABASE_URL)throw new Error("DATABASE_URL is required");
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==="true"?{rejectUnauthorized:false}:false});
const creators=[
["ssundee","Ssundee","Minecraft chaos, challenges, and unforgettable series.","A creator known for energetic Minecraft videos, challenges, and group adventures.","https://www.youtube.com/@SSundee/videos","/images/Ssundeepf.jpg"],
["sam","Sam Gladiator","Stories and adventures from the Minecraft community.","A creator featured in the MC Golden Era collection of Minecraft creators.","https://www.youtube.com/@SamGladiator/videos","/images/sampf.jpg"],
["aphmau","Aphmau","Characters, roleplay, and Minecraft stories.","A creator known for Minecraft roleplay, characters, and storytelling series.","https://www.youtube.com/@Aphmau/videos","/images/aphpf.jpeg"],
["stampy","Stampy","A colorful world of Minecraft adventures.","A creator whose Minecraft videos and worlds became memorable for many viewers.","https://www.youtube.com/@stampylongnose/videos","/images/stampypf.jpg"]];
const shows=[
["ssundee","SkyFactory","The SkyFactory series is a popular Minecraft modpack that features a unique take on the game's mechanics and gameplay.","https://www.youtube.com/watch?v=ddzrrKFu8Ok","/images/skyfactory.jpg",2017],
["ssundee","Lucky Blocks","The Lucky Blocks mod adds a variety of new blocks to Minecraft, each with unique and unpredictable effects.","https://www.youtube.com/watch?v=vt3baC4zEOE","/images/luckyblocks.jpg",2017],
["sam","Yandere High School","Sam begins his first day at Akademi High School, where he meets new friends and discovers a strange new world.","https://www.youtube.com/watch?v=pzBt4KZrWCY","/images/YHS.jpg",2016],
["sam","Tokyo Soul","Sam starts a new life in Tokyo, meeting new people and facing a whole new set of adventures.","https://www.youtube.com/watch?v=sAvCUxCL8Xg","/TS.jpg",2018],
["aphmau","MyStreet","A Minecraft roleplay series that follows Aphmau and her friends through friendship, comedy, and exciting adventures.","https://www.youtube.com/watch?v=Od0TYpe_JKo","/images/mystreet.jpg",2015],
["aphmau","MC Comes Alive","A Minecraft series featuring village life, new characters, and fun adventures.","https://www.youtube.com/watch?v=kKBcykiYvP4","/images/mca.jpg",2016],
["stampy","Stampy's Lovely World","Stampy's iconic Minecraft series where he builds, explores, and goes on adventures with his friends.","https://www.youtube.com/watch?v=lWUkHA3yA90","/images/time.jpg",2012],
["stampy","Stampy's Adventures","Fun Minecraft adventures featuring Stampy and his friends as they explore new worlds and take on exciting challenges.","https://www.youtube.com/watch?v=z2u6-0lBKHQ","/images/ibs.jpg",2014]
];
(async()=>{const c=await pool.connect();try{await c.query("BEGIN");for(const row of creators)await c.query(`INSERT INTO creators(slug,name,tagline,bio,channel_url,image_path) VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT(slug) DO UPDATE SET name=EXCLUDED.name,tagline=EXCLUDED.tagline,bio=EXCLUDED.bio,channel_url=EXCLUDED.channel_url,image_path=EXCLUDED.image_path,updated_at=NOW()`,row);
for(const show of shows)await c.query(`INSERT INTO series(creator_id,title,description,video_url,thumbnail_path,release_year) SELECT id,$2,$3,$4,$5,$6 FROM creators WHERE slug=$1 ON CONFLICT(creator_id,title) DO UPDATE SET description=EXCLUDED.description,video_url=EXCLUDED.video_url,thumbnail_path=EXCLUDED.thumbnail_path,release_year=EXCLUDED.release_year,updated_at=NOW()`,show);
if(process.env.SEED_ADMIN_EMAIL&&process.env.SEED_ADMIN_PASSWORD){if(process.env.SEED_ADMIN_PASSWORD.length<12)throw new Error("SEED_ADMIN_PASSWORD must be at least 12 characters.");const hash=await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD,12);await c.query("INSERT INTO users(name,email,password_hash,role) VALUES('Site Administrator',$1,$2,'admin') ON CONFLICT(email) DO NOTHING",[process.env.SEED_ADMIN_EMAIL.toLowerCase(),hash]);}
await c.query("COMMIT");console.log("Seed complete: creator profiles, eight featured series, and optional first admin.");}catch(e){await c.query("ROLLBACK");throw e;}finally{c.release();await pool.end();}})().catch(e=>{console.error(e.message);process.exitCode=1;});
