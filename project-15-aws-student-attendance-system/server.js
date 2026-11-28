// Node.js Express Attendance Backend
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

let studentRecords = [
    { id: 1, roll: "24CSE01", name: "Aarav Sharma", attended: 18, totalClasses: 20 },
    { id: 2, roll: "24CSE02", name: "Uttkarsh Verma", attended: 20, totalClasses: 20 }
];

app.get('/api/students', (req, res) => {
    res.json(studentRecords);
});

app.post('/api/attendance', (req, res) => {
    const { date, attendanceData } = req.body;
    // Process attendance payload
    res.json({ message: "Attendance recorded successfully for " + date });
});

app.listen(PORT, () => {
    console.log(`Attendance System Backend running on port ${PORT}`);
});
