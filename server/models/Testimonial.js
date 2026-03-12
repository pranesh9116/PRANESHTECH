const mongoose = require('mongoose');

const TestimonialSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    avatar: { type: String, default: '' },   // initials or URL
    rating: { type: Number, default: 5, min: 1, max: 5 },
    text: { type: String, required: true },
    color: { type: String, default: '#5b6ef5' },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', TestimonialSchema);
