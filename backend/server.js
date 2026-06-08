const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("DEVAPRIYA TEST 123");
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (error) {
    console.error("DB ERROR:", error.message);
    res.status(500).send(error.message);
  }
});
app.get("/hello", (req, res) => {
  res.send("Hello Broo");
});
app.get("/projects", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM projects ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching projects");
  }
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});