const mongoose = require('mongoose');

const MilestoneSchema = new mongoose.Schema({
    name: { type: String, required: true },
    completed: { type: Boolean, default: false },
    dueDate: Date,
}, { _id: false });

const TeamMemberSchema = new mongoose.Schema({
    name: { type: String, default: '' },
    avatar: { type: String, default: '' },
    role: { type: String, default: '' },
}, { _id: false });

const ClientProjectSchema = new mongoose.Schema({
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ClientUser',
        required: true,
    },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: 'General' },
    description: { type: String, default: '' },
    status: {
        type: String,
        enum: ['active', 'testing', 'completed', 'paused', 'planning'],
        default: 'planning',
    },
    phase: { type: String, default: 'Discovery' },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    deadline: { type: Date },
    team: [TeamMemberSchema],
    milestones: [MilestoneSchema],
    coverImage: { type: String, default: '' },
    tags: [String],
    hoursLogged: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('ClientProject', ClientProjectSchema);
