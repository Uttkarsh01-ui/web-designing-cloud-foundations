// Node.js Express Backend for Food Ordering
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 4003;

app.use(cors());
app.use(express.json());

app.post('/api/food/order', (req, res) => {
    const order = req.body;
    console.log("Food order logged to database:", order);
    res.json({ message: "Order stored", id: "CFE-" + Math.floor(Math.random() * 10000) });
});

app.listen(PORT, () => {
    console.log(`Food Ordering Backend running on port ${PORT}`);
});
