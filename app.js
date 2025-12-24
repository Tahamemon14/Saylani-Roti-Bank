const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'tahamuhammad037@gmail.com', // Apna Gmail likhein
        pass: 'bdmc gsdq ngpk jyms'    // Google App Password (16 digits)
    }
});
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// 1. MongoDB Connection
// MONGO_URI apne .env file mein rakhein ya yahan link dalein
const MONGO_URI = "mongodb+srv://saylaniUser:saylaniuser@cluster0.joffoms.mongodb.net/?appName=Cluster0";

mongoose.connect(MONGO_URI)
    .then(() => console.log("Saylani Database Connected ✅"))
    .catch((err) => console.log("MongoDB Connection Error ❌:", err));

// 2. Import Routes
const webhookRoutes = require('./routes/webhook');
app.use('/api', webhookRoutes); 

// 3. Serve Landing Page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Port Settings
const PORT = process.env.PORT || 3000;
// Dialogflow Webhook Handle karne ke liye (Project #02 Requirement)
app.post('/webhook', async (req, res) => {
    // Ye line sabse zaroori hai, iske bagair parameters nahi milenge
    const parameters = req.body.queryResult.parameters; 
    const intentName = req.body.queryResult.intent.displayName;

    console.log("Intent Received:", intentName);

    if (intentName === 'Registration.Start') { //
        try {
            const newUser = new User({
                name: parameters.name,
                email: parameters.email,
                phone: parameters.phone,
                course: parameters.course
            });
            
            await newUser.save(); //

            // Nodemailer Email Logic
            const mailOptions = {
                from: 'Saylani Welfare',
                to: parameters.email,
                subject: 'Registration Successful ✅',
                text: `Salam ${parameters.name}, Aapka registration ho gaya hai.`
            };
            transporter.sendMail(mailOptions);

            return res.json({
                fulfillmentText: `Mubarak ho ${parameters.name}! Saylani IT Training mein aapka registration ho gaya hai. ✅`
            });

        } catch (error) {
            console.error("Save Error:", error);
            return res.json({ fulfillmentText: "Database mein data save nahi ho saka." });
        }
    }
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT} 🚀`);
});