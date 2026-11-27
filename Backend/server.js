const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Online Polling System Running");
});

// Add Vote
app.post("/vote", (req, res) => {
  const { option_name } = req.body;

  db.query(
    "INSERT INTO votes(option_name) VALUES (?)",
    [option_name],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: "Database Error"
        });
      }

      res.json({
        message: "Vote Saved Successfully"
      });
    }
  );
});

// Show Results
app.get("/results", (req, res) => {
  db.query(
    "SELECT option_name, COUNT(*) AS votes FROM votes GROUP BY option_name",
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: "Database Error"
        });
      }

      res.json(result);
    }
  );
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});