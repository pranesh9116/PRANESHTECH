const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
        },
        icon: {
            type: String,
            default: 'Globe',
        },
        features: [String],
        priceFrom: { type: Number, default: 0 },
        category: {
            type: String,
            enum: ['Development', 'Design', 'Marketing', 'Cloud', 'Other'],
            default: 'Development',
        },
        isActive: { type: Boolean, default: true },
        order: { type: Number, default: 0 },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Service', ServiceSchema);
