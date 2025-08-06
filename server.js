const express = require('express');
const twilio = require('twilio');
const jwt = require('jsonwebtoken');
const axios = require('axios');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true
}));

const twilioClient = new twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

// Google OAuth
app.post('/auth/google', async (req, res) => {
    try {
        const { token } = req.body;
        const response = await axios.get('https://www.googleapis.com/oauth2/v3/tokeninfo', {
            params: { id_token: token }
        });
        if (response.data.email) {
            req.session.user = { email: response.data.email };
            res.json({ success: true });
        } else {
            res.json({ success: false });
        }
    } catch (error) {
        res.json({ success: false });
    }
});

// Phone OTP
app.post('/auth/phone/send-otp', async (req, res) => {
    const { phone } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    req.session.otp = { phone, code: otp, expires: Date.now() + 5 * 60 * 1000 };

    try {
        await twilioClient.messages.create({
            body: `Your Xoltial OTP is ${otp}`,
            from: process.env.TWILIO_PHONE,
            to: phone
        });
        res.json({ success: true });
    } catch (error) {
        res.json({ success: false });
    }
});

app.post('/auth/phone/verify-otp', (req, res) => {
    const { phone, otp } = req.body;
    const storedOtp = req.session.otp;

    if (storedOtp && storedOtp.phone === phone && storedOtp.code === otp && Date.now() < storedOtp.expires) {
        req.session.user = { phone };
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

// Check login status
app.get('/auth/check', (req, res) => {
    res.json({ loggedIn: !!req.session.user });
});

// Download book
app.get('/download', (req, res) => {
    if (!req.session.user) {
        return res.redirect('/');
    }
    res.download(path.join(__dirname, '../public/book.pdf'));
});

// AI Chatbot
app.post('/chat', async (req, res) => {
    const { message } = req.body;
    try {
        const response = await axios.post('https://api.x.ai/grok', {
            message: `Answer this question about the book 'Trigger Her Mind' by Satyam: ${message}`,
            api_key: process.env.XAI_API_KEY
        });
        res.json({ response: response.data.answer });
    } catch (error) {
        res.json({ response: 'Sorry, I could not process your question.' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));