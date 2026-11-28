// Node.js Express Backend for Student Management System
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let students = [
    { id: 1, roll: "24CSE101", name: "Uttkarsh Verma", branch: "CSE", email: "uttkarsh@college.edu", cgpa: "9.20" }
];

// CRUD: Get All
app.get('/api/students', (req, res) => {
    res.json(students);
});

// CRUD: Create
app.post('/api/students', (req, res) => {
    const newStudent = { id: Date.now(), ...req.body };
    students.push(newStudent);
    res.status(201).json(newStudent);
});

// CRUD: Update
app.put('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        students[index] = { id, ...req.body };
        res.json(students[index]);
    } else {
        res.status(404).json({ error: "Student not found" });
    }
});

// CRUD: Delete
app.delete('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    students = students.filter(s => s.id !== id);
    res.json({ message: "Student deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Student Management API server running on port ${PORT}`);
});
