// models/user.js

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    // Fields from your signup form
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, minlength: 6 }, // **REMEMBER: HASH THIS IN A REAL APP!**
    phoneNumber: { type: String, required: false },
    location: { type: String, required: false }
}, {
    timestamps: true // Adds 'createdAt' and 'updatedAt' automatically
});

module.exports = mongoose.model('User', userSchema);