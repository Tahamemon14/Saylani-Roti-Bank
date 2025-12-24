const mongoose = require('mongoose');

// Sir ke Project #02 ke mutabiq Registration Schema
const userSchema = new mongoose.Schema({
    full_name: { 
        type: String, 
        required: true 
    },
    cnic: { 
        type: String, 
        required: true, 
        unique: true // Taake ek CNIC se do baar registration na ho
    },
    email: { 
        type: String, 
        required: true 
    },
    phone: { 
        type: String, 
        required: true 
    },
    address: { 
        type: String, 
        required: true 
    },
    program: { 
        type: String, 
        required: true // Saylani Mass IT Training Program
    },
    id_card_url: { 
        type: String // Digital ID Card ka link yahan save hoga
    }
}, { 
    timestamps: true // Ye khud hi batayega registration kab hui
});

module.exports = mongoose.model('User', userSchema);