// Node.js Express Backend for EC2
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let feedbacks = [
    { id: 1, name: "Anonymous", subject: "Web Designing", rating: 5, comments: "Great lab exercises", date: new Date().toISOString() }
];

// GET Feedbacks API
app.get('/api/feedback', (req, res) => {
    res.json(feedbacks);
});

// POST Feedback API
app.post('/api/feedback', (req, res) => {
    const { name, subject, rating, comments } = req.body;
    if (!subject || !rating || !comments) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    const newEntry = {
        id: feedbacks.length + 1,
        name: name || "Anonymous",
        subject,
        rating: parseInt(rating),
        comments,
        date: new Date().toISOString()
    };
    feedbacks.unshift(newEntry);
    res.status(201).json({ message: "Feedback saved successfully", data: newEntry });
});

app.listen(PORT, () => {
    console.log(`Student Feedback Backend running on port ${PORT}`);
});
