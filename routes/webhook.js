const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Donation = require('../models/Donation');

// Sir ke Project #01 aur #02 ke liye Dialogflow Webhook
router.post('/fulfillment', async (req, res) => {
    try {
        const intentName = req.body.queryResult.intent.displayName;
        const parameters = req.body.queryResult.parameters;

        // Project #01: Roti Bank Donation
        if (intentName === 'Make_Donation') {
            const newDonation = new Donation({
                full_name: parameters.name,
                phone: parameters.phone,
                donation_type: parameters.donation_type,
                quantity: parameters.quantity,
                location: parameters.location
            });
            await newDonation.save();
            return res.json({ fulfillmentText: "JazakAllah! Aapki donation Saylani Roti Bank ke liye record ho gayi hai. ❤️" });
        }

        // Project #02: Student Registration
        if (intentName === 'Register_Student') {
            const newUser = new User({
                full_name: parameters.name,
                cnic: parameters.cnic,
                email: parameters.email,
                phone: parameters.phone,
                address: parameters.address,
                program: parameters.program
            });
            await newUser.save();
            return res.json({ fulfillmentText: "Mubarak ho! Saylani IT Training (SMIT) mein aapki registration ho gayi hai. ✅" });
        }

        // Default response agar koi intent match na ho
        return res.json({ fulfillmentText: "Main aapki kaise madad kar sakta hoon? Aap Roti Bank ya Admission ke baare mein pooch sakte hain." });

    } catch (err) {
        console.error("Webhook Error:", err);
        res.json({ fulfillmentText: "System mein thora masla hai, please thori der baad koshish karein." });
    }
});

module.exports = router;