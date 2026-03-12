const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Invalid email'],
        },
        phone: {
            type: String,
            default: '',
        },
        subject: {
            type: String,
            default: 'General Inquiry',
        },
        message: {
            type: String,
            required: [true, 'Message is required'],
            minlength: [10, 'Message must be at least 10 characters'],
        },
        status: {
            type: String,
            enum: ['new', 'read', 'replied', 'archived'],
            default: 'new',
        },
        type: {
            type: String,
            enum: ['contact', 'proposal'],
            default: 'contact',
        },
        // Proposal-specific extras
        budget: { type: String, default: '' },
        timeline: { type: String, default: '' },
        ipAddress: String,
        userAgent: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model('Contact', ContactSchema);
