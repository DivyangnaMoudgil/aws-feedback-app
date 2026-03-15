const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// database connection
const db = mysql.createConnection({
  host: "RDS_ENDPOINT",
  user: "admin",
  password: "password",
  database: "feedbackdb"
});

// health check for load balancer
app.get("/health", (req, res) => {
  res.send("OK");
});

// get all messages
app.get("/messages", (req, res) => {
  db.query("SELECT * FROM messages", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// insert message
app.post("/messages", (req, res) => {

  const text = req.body.text;

  db.query(
    "INSERT INTO messages (text) VALUES (?)",
    [text],
    (err) => {
      if (err) throw err;
      res.send("Message Added");
    }
  );

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});