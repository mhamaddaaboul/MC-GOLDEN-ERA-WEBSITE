const express = require("express");
const cors = require("cors");
const db = require("./config.js");

const app = express();

app.use(cors());
app.use(express.json());

// Check whether the user is an administrator.
// The role is checked in the database, not taken from the form.
function checkAdmin(req, res, next) {
  const userID = req.headers["user-id"];

  if (!userID) {
    return res.status(401).json({ error: "Please log in first." });
  }

  db.query("SELECT Role FROM users WHERE UserID = ?", [userID], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Database error." });
    }

    if (data.length === 0 || data[0].Role !== "admin") {
      return res.status(403).json({ error: "Administrator access required." });
    }

    next();
  });
}

// SIGN UP: every new account starts as a member.
app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const q = "INSERT INTO users (Name, Email, UserPassword, Role) VALUES (?, ?, ?, 'member')";

  db.query(q, [name, email, password], (err, data) => {
    if (err) {
      console.log(err);
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ error: "This email is already registered." });
      }
      return res.status(500).json({ error: "Could not create the account." });
    }

    db.query(
      "SELECT UserID, Name, Email, Role FROM users WHERE UserID = ?",
      [data.insertId],
      (userError, userData) => {
        if (userError) {
          return res.status(500).json({ error: "Account created, but could not load it." });
        }
        return res.json(userData[0]);
      }
    );
  });
});

// LOG IN: check the account in the users table.
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const q = "SELECT UserID, Name, Email, Role FROM users WHERE Email = ? AND UserPassword = ?";

  db.query(q, [email, password], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Database error." });
    }

    if (data.length === 0) {
      return res.status(401).json({ error: "Email or password is incorrect." });
    }

    return res.json(data[0]);
  });
});

// GET all creators.
app.get("/creators", (req, res) => {
  const q = "SELECT * FROM creators ORDER BY CreatorID";

  db.query(q, (err, data) => {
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

  if (!Slug || !Name || !Biography) {
    return res.status(400).json({ error: "Slug, name, and biography are required." });
  }

  const q = "INSERT INTO creators (Slug, Name, Tagline, Biography, ChannelURL, ImagePath) VALUES (?, ?, ?, ?, ?, ?)";

  db.query(q, [Slug, Name, Tagline || "", Biography, ChannelURL || "", ImagePath || ""], (err, data) => {
    if (err) {
      console.log(err);
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ error: "This creator already exists." });
      }
      return res.status(500).json({ error: "Could not add creator." });
    }
    return res.json({ message: "Creator added.", CreatorID: data.insertId });
  });
});

// UPDATE a creator (administrator only).
app.put("/creators/:id", checkAdmin, (req, res) => {
  const { Slug, Name, Tagline, Biography, ChannelURL, ImagePath } = req.body;

  if (!Slug || !Name || !Biography) {
    return res.status(400).json({ error: "Slug, name, and biography are required." });
  }

  const q = "UPDATE creators SET Slug=?, Name=?, Tagline=?, Biography=?, ChannelURL=?, ImagePath=? WHERE CreatorID=?";
  db.query(q, [Slug, Name, Tagline || "", Biography, ChannelURL || "", ImagePath || "", req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not update creator." });
    }
    if (data.affectedRows === 0) {
      return res.status(404).json({ error: "Creator not found." });
    }
    return res.json({ message: "Creator updated." });
  });
});

// DELETE a creator (administrator only).
app.delete("/creators/:id", checkAdmin, (req, res) => {
  db.query("DELETE FROM creators WHERE CreatorID = ?", [req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not delete creator." });
    }
    if (data.affectedRows === 0) {
      return res.status(404).json({ error: "Creator not found." });
    }
    return res.json({ message: "Creator deleted." });
  });
});

// GET series. creatorId is optional.
app.get("/series", (req, res) => {
  let q = "SELECT series.*, creators.Name AS CreatorName FROM series INNER JOIN creators ON series.CreatorID = creators.CreatorID";
  let values = [];

  if (req.query.creatorId) {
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

  if (!CreatorID || !Title || !Description) {
    return res.status(400).json({ error: "Creator, title, and description are required." });
  }

  const q = "INSERT INTO series (CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(q, [CreatorID, Title, Description, VideoURL || "", ThumbnailPath || "", ReleaseYear || null], (err, data) => {
    if (err) {
      console.log(err);
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ error: "This creator already has a series with that title." });
      }
      return res.status(500).json({ error: "Could not add series." });
    }
    return res.json({ message: "Series added.", SeriesID: data.insertId });
  });
});

// UPDATE series (administrator only).
app.put("/series/:id", checkAdmin, (req, res) => {
  const { CreatorID, Title, Description, VideoURL, ThumbnailPath, ReleaseYear } = req.body;

  if (!CreatorID || !Title || !Description) {
    return res.status(400).json({ error: "Creator, title, and description are required." });
  }

  const q = "UPDATE series SET CreatorID=?, Title=?, Description=?, VideoURL=?, ThumbnailPath=?, ReleaseYear=? WHERE SeriesID=?";
  db.query(q, [CreatorID, Title, Description, VideoURL || "", ThumbnailPath || "", ReleaseYear || null, req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not update series." });
    }
    if (data.affectedRows === 0) {
      return res.status(404).json({ error: "Series not found." });
    }
    return res.json({ message: "Series updated." });
  });
});

// DELETE series (administrator only).
app.delete("/series/:id", checkAdmin, (req, res) => {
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

// SAVE a contact form message.
app.post("/contact", (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: "All contact fields are required." });
  }

  const q = "INSERT INTO contact_messages (Name, Email, Subject, Message) VALUES (?, ?, ?, ?)";
  db.query(q, [name, email, subject, message], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not save your message." });
    }
    return res.json({ message: "Your message has been saved." });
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

// UPDATE contact message status (administrator only).
app.put("/contact/:id/status", checkAdmin, (req, res) => {
  const { Status } = req.body;

  if (!Status) {
    return res.status(400).json({ error: "Status is required." });
  }

  db.query("UPDATE contact_messages SET Status = ? WHERE MessageID = ?", [Status, req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not update message." });
    }
    if (data.affectedRows === 0) {
      return res.status(404).json({ error: "Message not found." });
    }
    return res.json({ message: "Message status updated." });
  });
});

// GET dashboard totals (administrator only).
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
  const { Role } = req.body;

  if (Role !== "admin" && Role !== "member") {
    return res.status(400).json({ error: "Role must be admin or member." });
  }

  db.query("UPDATE users SET Role = ? WHERE UserID = ?", [Role, req.params.id], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Could not update user role." });
    }
    if (data.affectedRows === 0) {
      return res.status(404).json({ error: "User not found." });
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

app.listen(5000, () => {
  console.log("Connected to the backend on port 5000.");
});
