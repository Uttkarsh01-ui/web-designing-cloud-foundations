// Node.js Express Backend for Shopping Website
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 4002;

app.use(cors());
app.use(express.json());

app.post('/api/orders', (req, res) => {
    const { items, totalAmount } = req.body;
    console.log("Recorded order in RDS:", items, "Total:", totalAmount);
    res.json({ status: "SUCCESS", orderId: "ORD-" + Date.now() });
});

app.listen(PORT, () => {
    console.log(`Shopping Backend running on port ${PORT}`);
});
