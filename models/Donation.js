const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
    full_name: { type: String, required: true },
    phone: { type: String, required: true },
    donation_type: { type: String, enum: ['cash', 'food'], required: true },
    quantity: { type: Number, required: true },
    location: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);