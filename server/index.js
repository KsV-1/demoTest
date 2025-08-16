// server/index.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Temporary in-memory data (no DB yet)
let students = [
  { id: 1, name: "John Doe", age: 20 },
  { id: 2, name: "Jane Smith", age: 22 },
  { id: 3, name: "Jenny Doe", age: 22 },
  { id: 4, name: "Jon Liver", age: 22 },
];

// GET all students
app.get("/api/students", (req, res) => {
  res.json(students);
});

// GET single student
app.get("/api/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.json(student);
});

// POST new student
app.post("/api/students", (req, res) => {
  const newStudent = { id: Date.now(), ...req.body };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// PUT update student
app.put("/api/students/:id", (req, res) => {
  const idx = students.findIndex(s => s.id === parseInt(req.params.id));
  if (idx === -1) {
    return res.status(404).json({ message: "Student not found" });
  }
  students[idx] = { ...students[idx], ...req.body };
  res.json(students[idx]);
});

// DELETE student
app.delete("/api/students/:id", (req, res) => {
  const idx = students.findIndex(s => s.id === parseInt(req.params.id));
  if (idx === -1) {
    return res.status(404).json({ message: "Student not found" });
  }
  const deleted = students.splice(idx, 1);
  res.json(deleted[0]);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
