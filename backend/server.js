const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const apiRoutes = require('./routes/api');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Main MVP Routes Mount Point
app.use('/api', apiRoutes);

// Health Check Endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'AgriConnect Backend is running 🚜' });
});

// Database connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/agriconnect_local';
mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected successfully'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Available endpoints:');
    console.log(' - GET /api/farmers/:id/dashboard');
    console.log(' - GET /api/market/prices');
    console.log(' - GET /api/ai/forecast');
});
