const mongoose = require('mongoose');

const VisitorSchema = new mongoose.Schema({
    ip: String,
    userAgent: String,
    date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Visitor', VisitorSchema);
