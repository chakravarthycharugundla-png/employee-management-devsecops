
const express = require("express");
const cors = require("cors");
const { DatabaseSync } = require("node:sqlite");

const app = express();
const PORT = process.env.PORT || 5000;

// Persistent SQLite database path
const DB_PATH = process.env.DB_PATH || "./employees.db";
const db = new DatabaseSync(DB_PATH);

app.use(cors());
app.use(express.json());

// Create employees table
db.exec(`
  CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    role TEXT NOT NULL
  )
`);

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    database: "connected"
  });
});

// Get all employees
app.get("/api/employees", (req, res) => {
  const employees = db
    .prepare("SELECT * FROM employees")
    .all();

  res.json(employees);
});

// Add employee
app.post("/api/employees", (req, res) => {
  const { name, role } = req.body;

  if (!name || !role) {
    return res.status(400).json({
      message: "Name and role required"
    });
  }

  const result = db
    .prepare(
      "INSERT INTO employees (name, role) VALUES (?, ?)"
    )
    .run(name, role);

  res.status(201).json({
    id: Number(result.lastInsertRowid),
    name,
    role
  });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
  console.log(`SQLite database: ${DB_PATH}`);
});

