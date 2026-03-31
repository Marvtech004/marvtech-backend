require("dotenv").config(); // Load environment variables first
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Variables from .env file
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// Connect to MongoDB
mongoose.connect(MONGO_URI)
 .then(() => console.log("✅ MongoDB Connected"))
 .catch(err => console.error("❌ MongoDB Connection Error:", err));

// Basic Route to test if server is working
app.get('/', (req, res) => {
 res.send('API is running successfully!');
});

// Start Server
app.listen(PORT, () => {
 console.log(`🚀 Server running on port ${PORT}`);
});