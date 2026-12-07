const path = require("path");

const express = require("express");
const knex = require("knex");

const db = knex({
  client: "sqlite3",
  connection: {
    filename: path.join(__dirname, "database", "tasks.sqlite3"),
  },
  useNullAsDefault: true,
});

const app = express();
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/user-count", async (req, res) => {
  try {
    const result = await db("user").count("* as userCount").first();

    res.json({
      userCount: result.userCount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database query failed" });
  }
});

app.get("/courses", (req, res) => {
  res.json({
    courses: ["HTML and CSS", "JavaScript", "Cloud Computing"],
  });
});

app.get("/teachers", (req, res) => {
  res.json({
    teachers: [
      { name: "John Doe", subject: "HTML and CSS" },
      { name: "Michael", subject: "JavaScript" },
      { name: "Roberto", subject: "Cloud Computing" },
    ],
  });
});
app.get("/about", (req, res) => {
  res.send("School of Coding leading to perfection");
});
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
