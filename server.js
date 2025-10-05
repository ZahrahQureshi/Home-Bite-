const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('./models/user');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const DB_URI = process.env.MONGO_URI;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from frontend folder
app.use(express.static(path.join(__dirname, 'frontend')));

// MongoDB connection
mongoose.connect(DB_URI)
    .then(() => console.log('✅ MongoDB connected successfully!'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Root route → login/signup page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'login_signup.html'));
});

// Serve web.html after signup/login
app.get('/web.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'web.html'));
});

// Signup route
app.post('/signup', async (req, res) => {
    try {
        const { username, phoneNumber, email, password, location } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Missing required fields.' });
        }

        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            return res.status(400).json({ message: 'Username or Email already in use.' });
        }

        const newUser = new User({ username, phoneNumber, email, password, location });
        await newUser.save();

        res.status(201).json({
            message: 'User registered successfully!',
            user: { username: newUser.username, email: newUser.email }
        });
    } catch (err) {
        res.status(500).json({ message: 'Registration failed.', error: err.message });
    }
});

// Login route
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });
        if (!user || user.password !== password) {
            return res.status(401).json({ message: 'Invalid username or password.' });
        }

        res.status(200).json({
            message: `Login successful! Welcome ${user.username}.`,
            user: { id: user._id, username: user.username, email: user.email }
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal login error.', error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server listening on http://localhost:${PORT}`);
});
