const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
    text: { type: String, required: true },
    sender: { type: String, enum: ['client', 'admin'], default: 'client' },
    senderName: { type: String, default: '' },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
}, { _id: true });

const ClientMessageThreadSchema = new mongoose.Schema({
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ClientUser',
        required: true,
    },
    subject: { type: String, default: 'General Inquiry' },
    isArchived: { type: Boolean, default: false },
    messages: [MessageSchema],
    lastMessageAt: { type: Date, default: Date.now },
    adminUnread: { type: Number, default: 0 },
    clientUnread: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('ClientMessageThread', ClientMessageThreadSchema);
