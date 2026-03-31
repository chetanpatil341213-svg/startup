const mongoose = require('mongoose');

// Mongoose Schemas mapped to our MVP ERD (Entity Relationship Diagram)

const FarmerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    location: {
        state: String,
        district: String,
        village: String
    },
    totalRevenue: { type: Number, default: 0 }
}, { timestamps: true });

const CropSchema = new mongoose.Schema({
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
    name: { type: String, required: true }, // e.g. "Tomatoes"
    quantityKg: { type: Number, required: true },
    pricePerKg: { type: Number, required: true },
    harvestDate: { type: Date }
}, { timestamps: true });

const OrderSchema = new mongoose.Schema({
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer', required: true },
    retailerId: { type: String, required: true }, // Would link to a Retailer schema
    cropId: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop', required: true },
    qtyKg: { type: Number, required: true },
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ['Pending', 'In Transit', 'Delivered', 'Cancelled'], default: 'Pending' },
    logistics: {
        truckNumber: String,
        driverPhone: String
    }
}, { timestamps: true });


module.exports = {
    Farmer: mongoose.model('Farmer', FarmerSchema),
    Crop: mongoose.model('Crop', CropSchema),
    Order: mongoose.model('Order', OrderSchema)
};
