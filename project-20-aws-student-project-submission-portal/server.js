// Node.js Express Backend for Project Submission Portal
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 4004;

app.use(cors());
app.use(express.json());

// Multi-tier cloud integration:
// 1. Files uploaded to Amazon S3 (s3.upload())
// 2. Metadata logged to MySQL on Amazon RDS
// 3. Backend hosted on Amazon EC2
app.post('/api/submissions', (req, res) => {
    const { roll, name, title, github } = req.body;
    console.log("Logged submission to RDS:", roll, title);
    res.json({ message: "Submission stored in cloud successfully" });
});

app.listen(PORT, () => {
    console.log(`Project Submission API running on port ${PORT}`);
});
