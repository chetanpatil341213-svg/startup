const express = require('express');
const router = express.Router();

// Mock Data representing our MVP Database Schema (Indian Context)

const mockDashboardData = {
    farmerId: 'F1023',
    name: 'Ramesh Singh',
    kpis: {
        totalRevenue: 245500,
        activeOrders: 24,
        aiAlert: 'High Demand: Tomatoes (+20%)',
        wastageReducedKg: 150
    },
    recentOrders: [
        { id: 'ORD-001', retailer: 'FreshMart City', crop: 'Tomatoes', qty: '50 kg', status: 'Pending', amount: 12450 },
        { id: 'ORD-002', retailer: 'Green Grocery', crop: 'Organic Wheat', qty: '200 kg', status: 'In Transit', amount: 34800 },
        { id: 'ORD-003', retailer: 'Local Coop', crop: 'Potatoes', qty: '100 kg', status: 'Delivered', amount: 7200 }
    ],
    logistics: {
        activeRouteId: 'RT-592',
        truck: 'DL-1A-4521',
        status: '15 mins away from Green Grocery'
    }
};

const mockMarketPrices = [
    { crop: 'Tomatoes', price: 45.00, trend: '+2.50', location: 'Local Mandi' },
    { crop: 'Wheat', price: 28.50, trend: '-1.25', location: 'Regional Hub' },
    { crop: 'Potatoes', price: 22.00, trend: '+0.75', location: 'Local Mandi' }
];

const mockAiForecast = [
    { day: 'Mon', tomatoes: 60, wheat: 40 },
    { day: 'Tue', tomatoes: 40, wheat: 50 },
    { day: 'Wed', tomatoes: 80, wheat: 45 },
    { day: 'Thu', tomatoes: 95, wheat: 55 },
    { day: 'Fri', tomatoes: 70, wheat: 60 },
];

// --- ROUTES ---

// 1. Get Farmer Dashboard Data
router.get('/farmers/:id/dashboard', (req, res) => {
    // In a real app, this would fetch from MongoDB using req.params.id
    res.json({
        success: true,
        data: mockDashboardData
    });
});

// 2. Get Live Market Prices
router.get('/market/prices', (req, res) => {
    res.json({
        success: true,
        data: mockMarketPrices
    });
});

// 3. Get AI Crop Demand Forecast
router.get('/ai/forecast', (req, res) => {
    res.json({
        success: true,
        data: mockAiForecast
    });
});

// 4. Create a Direct Order
router.post('/orders', (req, res) => {
    const { farmerId, retailerId, crop, qty, amount } = req.body;
    // In a real app, this creates a new Order document in MongoDB
    res.status(201).json({
        success: true,
        message: `Order for ${qty} of ${crop} placed successfully!`,
        orderId: 'ORD-004' // Simulated new ID
    });
});

module.exports = router;
