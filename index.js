import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // root user
  password: "",       // empty password
  database: "movies_db"
});

db.connect(err => {
  if (err) {
    console.log("❌ Database connection failed:", err.message);
    return;
  }
  console.log("✅ Connected to MySQL Database!");
});

// ----------- API Routes -----------

// GET all movies
app.get("/movies", (req, res) => {
  db.query("SELECT * FROM movies", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// POST new movie
app.post("/movies", (req, res) => {
  const { title, director, genre, release_year, rating } = req.body;
  const sql = "INSERT INTO movies (title, director, genre, release_year, rating) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [title, director, genre, release_year, rating], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Movie added!", id: result.insertId });
  });
});

// PUT update movie
app.put("/movies/:id", (req, res) => {
  const { id } = req.params;
  const { title, director, genre, release_year, rating } = req.body;
  const sql = "UPDATE movies SET title=?, director=?, genre=?, release_year=?, rating=? WHERE id=?";
  db.query(sql, [title, director, genre, release_year, rating, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Movie updated!" });
  });
});

// DELETE movie
app.delete("/movies/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM movies WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Movie deleted!" });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
