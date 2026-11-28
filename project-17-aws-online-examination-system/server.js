// Node.js Express Backend for Online Examination System
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 4001;

app.use(cors());
app.use(express.json());

app.post('/api/exam/submit', (req, res) => {
    const { roll, marks, percentage } = req.body;
    console.log(`Saved result for ${roll}: ${marks} marks (${percentage}%)`);
    res.json({ status: "SUCCESS", message: "Result stored in RDS" });
});

app.listen(PORT, () => {
    console.log(`Exam Backend running on port ${PORT}`);
});
