import express from "express";
import cors from "cors";
import db from "./config.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  if (!req.body) req.body = {};
  next();
});

// Check administrator access against the users table.
// This follows the simple class-project approach and is for coursework/local testing.
function checkAdmin(req, res, next) {
  const userID = Number(req.headers["user-id"]);
  const password = req.headers["user-password"];

  if (!Number.isInteger(userID) || userID < 1 || !password) {
    return res.status(401).json({ error: "Please log in as an administrator." });
  }

  const q = "SELECT UserID FROM users WHERE UserID = ? AND UserPassword = ? AND Role = 'admin'";
  db.query(q, [userID, password], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not check administrator access." });
    }

    if (data.length === 0) {
      return res.status(403).json({ error: "Administrator access required." });
    }

    req.adminID = data[0].UserID;
    next();
  });
}

function validEmail(email) {
  return typeof email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validText(value, minLength, maxLength) {
  return typeof value === "string" &&
    value.trim().length >= minLength &&
    value.trim().length <= maxLength;
}

function validID(value) {
  return Number.isInteger(Number(value)) && Number(value) > 0;
}

function validOptionalURL(value) {
  return !value || (typeof value === "string" && /^https?:\/\//i.test(value.trim()));
}

// Basic connection and API test routes.
app.get("/", (req, res) => {
  res.send("MC Golden Era backend is running.");
});

app.get("/health", (req, res) => {
  db.query("SELECT 1", (err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ status: "error", database: "disconnected" });
    }
    return res.json({ status: "ok", database: "connected" });
  });
});

// SIGN UP: new accounts always receive the member role.
app.post("/signup", (req, res) => {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (!validText(name, 2, 80) || !validEmail(email) || password.length < 3 || password.length > 100) {
    return res.status(400).json({
      error: "Enter a name, a valid email address, and a password containing at least 3 characters."
    });
  }

  const q = "INSERT INTO users (Name, Email, UserPassword, Role) VALUES (?, ?, ?, 'member')";
  db.query(q, [name, email, password], (err, data) => {
    if (err) {
      console.log(err);
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ error: "This email is already registered." });
      }
      return res.status(500).json({ error: "Could not create the account." });
    }

    const selectQ = "SELECT UserID, Name, Email, Role FROM users WHERE UserID = ?";
    db.query(selectQ, [data.insertId], (userError, userData) => {
      if (userError) {
        console.log(userError);
        return res.status(500).json({ error: "The account was created, but could not be loaded." });
      }
      return res.status(201).json(userData[0]);
    });
  });
});

// LOG IN: members use their email; the seeded admin can use the username "admin".
app.post("/login", (req, res) => {
  const identifier = typeof req.body.identifier === "string"
    ? req.body.identifier.trim()
    : (typeof req.body.email === "string" ? req.body.email.trim() : "");
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (!identifier || !password) {
    return res.status(400).json({ error: "Username/email and password are required." });
  }

  const q = `
    SELECT UserID, Name, Email, Role
    FROM users
    WHERE (Email = ? OR (Name = ? AND Role = 'admin'))
      AND UserPassword = ?
    LIMIT 1
  `;

  db.query(q, [identifier.toLowerCase(), identifier, password], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not check the login details." });
    }

    if (data.length === 0) {
      return res.status(401).json({ error: "Username/email or password is incorrect." });
    }

    return res.json(data[0]);
  });
});

// GET all creator records.
app.get("/creators", (req, res) => {
  db.query("SELECT * FROM creators ORDER BY CreatorID", (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not load creators." });
    }
    return res.json(data);
  });
});

// ADD a creator (administrator only).
app.post("/creators", checkAdmin, (req, res) => {
  const { Slug, Name, Tagline, Biography, ChannelURL, ImagePath } = req.body;
  const slug = typeof Slug === "string" ? Slug.trim().toLowerCase() : "";
  const name = typeof Name === "string" ? Name.trim() : "";
  const biography = typeof Biography === "string" ? Biography.trim() : "";
  const tagline = typeof Tagline === "string" ? Tagline.trim() : "";
  const imagePath = typeof ImagePath === "string" ? ImagePath.trim() : "";

  if (!/^[a-z0-9-]{2,60}$/.test(slug) || !validText(name, 2, 100) ||
      !validText(biography, 10, 5000) || tagline.length > 180 ||
      imagePath.length > 255 || !validOptionalURL(ChannelURL)) {
    return res.status(400).json({ error: "Check the creator name, slug, biography, URL, and image path." });
  }

  const q = "INSERT INTO creators (Slug, Name, Tagline, Biography, ChannelURL, ImagePath) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(q, [slug, name, tagline, biography, ChannelURL ? ChannelURL.trim() : "", imagePath], (err, data) => {
    if (err) {
      console.log(err);
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ error: "This creator already exists." });
      }
      return res.status(500).json({ error: "Could not add creator." });
    }
    return res.status(201).json({ message: "Creator added.", CreatorID: data.insertId });
  });
});

// UPDATE a creator (administrator only).
app.put("/creators/:id", checkAdmin, (req, res) => {
  if (!validID(req.params.id)) {
    return res.status(400).json({ error: "Invalid creator ID." });
  }

  const { Slug, Name, Tagline, Biography, ChannelURL, ImagePath } = req.body;
  const slug = typeof Slug === "string" ? Slug.trim().toLowerCase() : "";
  const name = typeof Name === "string" ? Name.trim() : "";
  const biography = typeof Biography === "string" ? Biography.trim() : "";
  const tagline = typeof Tagline === "string" ? Tagline.trim() : "";
  const imagePath = typeof ImagePath === "string" ? ImagePath.trim() : "";

  if (!/^[a-z0-9-]{2,60}$/.test(slug) || !validText(name, 2, 100) ||
      !validText(biography, 10, 5000) || tagline.length > 180 ||
      imagePath.length > 255 || !validOptionalURL(ChannelURL)) {
    return res.status(400).json({ error: "Check the creator name, slug, biography, URL, and image path." });
  }

  const q = "UPDATE creators SET Slug=?, Name=?, Tagline=?, Biography=?, ChannelURL=?, ImagePath=? WHERE CreatorID=?";
  db.query(q, [slug, name, tagline, biography, ChannelURL ? ChannelURL.trim() : "", imagePath, req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ error: "That creator slug is already in use." });
      }
      return res.status(500).json({ error: "Could not update creator." });
    }
    if (data.affectedRows === 0) {
      return db.query("SELECT CreatorID FROM creators WHERE CreatorID = ?", [req.params.id], (checkErr, rows) => {
        if (checkErr) {
          console.log(checkErr);
          return res.status(500).json({ error: "Could not confirm the creator update." });
        }
        if (rows.length === 0) {
          return res.status(404).json({ error: "Creator not found." });
        }
        return res.json({ message: "Creator details are unchanged." });
      });
    }
    return res.json({ message: "Creator updated." });
  });
});

// DELETE a creator (administrator only). Its series are removed by the foreign key rule.
app.delete("/creators/:id", checkAdmin, (req, res) => {
  if (!validID(req.params.id)) {
    return res.status(400).json({ error: "Invalid creator ID." });
  }

  db.query("DELETE FROM creators WHERE CreatorID = ?", [req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not delete creator." });
    }
    if (data.affectedRows === 0) {
      return res.status(404).json({ error: "Creator not found." });
    }
    return res.json({ message: "Creator and its related series deleted." });
  });
});

// GET series, optionally filtered by creator.
app.get("/series", (req, res) => {
  let q = "SELECT series.*, creators.Name AS CreatorName FROM series INNER JOIN creators ON series.CreatorID = creators.CreatorID";
  const values = [];

  if (req.query.creatorId) {
    if (!validID(req.query.creatorId)) {
      return res.status(400).json({ error: "Invalid creatorId filter." });
    }
    q += " WHERE series.CreatorID = ?";
    values.push(req.query.creatorId);
  }

  q += " ORDER BY series.SeriesID";
  db.query(q, values, (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not load series." });
    }
    return res.json(data);
  });
});

// ADD series (administrator only).
app.post("/series", checkAdmin, (req, res) => {
  const { CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear } = req.body;
  const title = typeof Title === "string" ? Title.trim() : "";
  const description = typeof Description === "string" ? Description.trim() : "";
  const thumbnail = typeof ThumbnailPath === "string" ? ThumbnailPath.trim() : "";
  const year = ReleaseYear === "" || ReleaseYear === null || ReleaseYear === undefined
    ? null : Number(ReleaseYear);

  if (!validID(CreatorID) || !validText(title, 2, 140) ||
      !validText(description, 10, 3000) || !validOptionalURL(VideoURL) ||
      thumbnail.length > 255 || (year !== null && (!Number.isInteger(year) || year < 2000 || year > 2100))) {
    return res.status(400).json({ error: "Check the creator, title, description, video URL, thumbnail, and release year." });
  }

  const q = "INSERT INTO series (CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(q, [CreatorID, title, description, VideoURL ? VideoURL.trim() : "", thumbnail, year], (err, data) => {
    if (err) {
      console.log(err);
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ error: "This creator already has a series with that title." });
      }
      if (err.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({ error: "Select an existing creator." });
      }
      return res.status(500).json({ error: "Could not add series." });
    }
    return res.status(201).json({ message: "Series added.", SeriesID: data.insertId });
  });
});

// UPDATE series (administrator only).
app.put("/series/:id", checkAdmin, (req, res) => {
  if (!validID(req.params.id)) {
    return res.status(400).json({ error: "Invalid series ID." });
  }

  const { CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear } = req.body;
  const title = typeof Title === "string" ? Title.trim() : "";
  const description = typeof Description === "string" ? Description.trim() : "";
  const thumbnail = typeof ThumbnailPath === "string" ? ThumbnailPath.trim() : "";
  const year = ReleaseYear === "" || ReleaseYear === null || ReleaseYear === undefined
    ? null : Number(ReleaseYear);

  if (!validID(CreatorID) || !validText(title, 2, 140) ||
      !validText(description, 10, 3000) || !validOptionalURL(VideoURL) ||
      thumbnail.length > 255 || (year !== null && (!Number.isInteger(year) || year < 2000 || year > 2100))) {
    return res.status(400).json({ error: "Check the creator, title, description, video URL, thumbnail, and release year." });
  }

  const q = "UPDATE series SET CreatorID=?, Title=?, Description=?, VideoURL=?, ThumbnailPath=?, ReleaseYear=? WHERE SeriesID=?";
  db.query(q, [CreatorID, title, description, VideoURL ? VideoURL.trim() : "", thumbnail, year, req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ error: "That creator already has a series with this title." });
      }
      if (err.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({ error: "Select an existing creator." });
      }
      return res.status(500).json({ error: "Could not update series." });
    }
    if (data.affectedRows === 0) {
      return db.query("SELECT SeriesID FROM series WHERE SeriesID = ?", [req.params.id], (checkErr, rows) => {
        if (checkErr) {
          console.log(checkErr);
          return res.status(500).json({ error: "Could not confirm the series update." });
        }
        if (rows.length === 0) {
          return res.status(404).json({ error: "Series not found." });
        }
        return res.json({ message: "Series details are unchanged." });
      });
    }
    return res.json({ message: "Series updated." });
  });
});

// DELETE series (administrator only).
app.delete("/series/:id", checkAdmin, (req, res) => {
  if (!validID(req.params.id)) {
    return res.status(400).json({ error: "Invalid series ID." });
  }

  db.query("DELETE FROM series WHERE SeriesID = ?", [req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not delete series." });
    }
    if (data.affectedRows === 0) {
      return res.status(404).json({ error: "Series not found." });
    }
    return res.json({ message: "Series deleted." });
  });
});

// SAVE a contact form message. Visitors may submit without an account.
app.post("/contact", (req, res) => {
  const { name, email, subject, message } = req.body;
  const contactName = typeof name === "string" ? name.trim() : "";
  const contactEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  const contactSubject = typeof subject === "string" ? subject.trim() : "";
  const contactMessage = typeof message === "string" ? message.trim() : "";

  if (!validText(contactName, 2, 80) || !validEmail(contactEmail) ||
      !validText(contactSubject, 3, 140) || !validText(contactMessage, 10, 3000)) {
    return res.status(400).json({ error: "Enter a valid name, email, subject, and message (at least 10 characters)." });
  }

  const q = "INSERT INTO contact_messages (Name, Email, Subject, Message) VALUES (?, ?, ?, ?)";
  db.query(q, [contactName, contactEmail, contactSubject, contactMessage], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not save your message." });
    }
    return res.status(201).json({ message: "Your message has been saved.", MessageID: data.insertId });
  });
});

// GET contact messages (administrator only).
app.get("/contact", checkAdmin, (req, res) => {
  db.query("SELECT * FROM contact_messages ORDER BY MessageID DESC", (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not load messages." });
    }
    return res.json(data);
  });
});

// UPDATE contact status (administrator only).
app.put("/contact/:id/status", checkAdmin, (req, res) => {
  const allowedStatuses = ["new", "read", "replied", "archived"];
  const status = typeof req.body.Status === "string" ? req.body.Status : "";

  if (!validID(req.params.id) || !allowedStatuses.includes(status)) {
    return res.status(400).json({ error: "Choose a valid message status." });
  }

  db.query("UPDATE contact_messages SET Status = ? WHERE MessageID = ?", [status, req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not update message status." });
    }
    if (data.affectedRows === 0) {
      return db.query("SELECT MessageID FROM contact_messages WHERE MessageID = ?", [req.params.id], (checkErr, rows) => {
        if (checkErr) {
          console.log(checkErr);
          return res.status(500).json({ error: "Could not confirm the message status." });
        }
        if (rows.length === 0) {
          return res.status(404).json({ error: "Message not found." });
        }
        return res.json({ message: "Message status is unchanged." });
      });
    }
    return res.json({ message: "Message status updated." });
  });
});

// DELETE a contact message (administrator only).
app.delete("/contact/:id", checkAdmin, (req, res) => {
  if (!validID(req.params.id)) {
    return res.status(400).json({ error: "Invalid message ID." });
  }

  db.query("DELETE FROM contact_messages WHERE MessageID = ?", [req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not delete message." });
    }
    if (data.affectedRows === 0) {
      return res.status(404).json({ error: "Message not found." });
    }
    return res.json({ message: "Message deleted." });
  });
});

// Dashboard totals (administrator only).
app.get("/admin/overview", checkAdmin, (req, res) => {
  const q = "SELECT (SELECT COUNT(*) FROM users) AS Users, (SELECT COUNT(*) FROM creators) AS Creators, (SELECT COUNT(*) FROM series) AS Series, (SELECT COUNT(*) FROM contact_messages WHERE Status='new') AS NewMessages";
  db.query(q, (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not load dashboard." });
    }
    return res.json(data[0]);
  });
});

// GET users (administrator only).
app.get("/users", checkAdmin, (req, res) => {
  db.query("SELECT UserID, Name, Email, Role FROM users ORDER BY UserID", (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not load users." });
    }
    return res.json(data);
  });
});

// UPDATE a user's role (administrator only).
app.put("/users/:id/role", checkAdmin, (req, res) => {
  const role = req.body.Role;

  if (!validID(req.params.id) || (role !== "admin" && role !== "member")) {
    return res.status(400).json({ error: "Choose a valid user and role." });
  }

  if (Number(req.params.id) === Number(req.adminID)) {
    return res.status(400).json({ error: "You cannot change your own administrator role." });
  }

  db.query("UPDATE users SET Role = ? WHERE UserID = ?", [role, req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not update user role." });
    }
    if (data.affectedRows === 0) {
      return db.query("SELECT UserID FROM users WHERE UserID = ?", [req.params.id], (checkErr, rows) => {
        if (checkErr) {
          console.log(checkErr);
          return res.status(500).json({ error: "Could not confirm the user role." });
        }
        if (rows.length === 0) {
          return res.status(404).json({ error: "User not found." });
        }
        return res.json({ message: "User role is unchanged." });
      });
    }
    return res.json({ message: "User role updated." });
  });
});

db.connect((err) => {
  if (err) {
    console.log("Could not connect to MySQL. Check config.js and make sure MySQL is running.");
    console.log(err);
    return;
  }
  console.log("Connected to the MySQL database.");
});

app.listen(PORT, () => {
  console.log("Connected to the backend on port " + PORT + ".");
});
