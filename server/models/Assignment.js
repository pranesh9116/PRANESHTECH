const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    name: { type: String, required: true },
    completed: { type: Boolean, default: false },
    order: { type: Number, default: 0 }
}, { _id: false });

const FileSchema = new mongoose.Schema({
    name: { type: String, required: true },
    url: { type: String, required: true },
    size: { type: String, default: '' },
    uploadedBy: { type: String, default: 'employee' }, // 'admin' or 'employee'
    uploadedAt: { type: Date, default: Date.now }
}, { _id: false });

const CommentSchema = new mongoose.Schema({
    text: { type: String, required: true },
    from: { type: String, default: 'employee' }, // 'admin' or 'employee'
    senderName: { type: String, default: '' },
    createdAt: { type: Date, default: Date.now }
}, { _id: false });

const AssignmentSchema = new mongoose.Schema({
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assignedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    instructions: { type: String, default: '' },
    status: {
        type: String,
        enum: ['in-review', 'changes-requested', 'approved', 'in-progress'],
        default: 'in-progress'
    },
    phase: {
        type: String,
        enum: ['Wireframing', 'Development', 'Testing', 'Deployment'],
        default: 'Wireframing'
    },
    tasks: [TaskSchema],
    employeeFiles: [FileSchema],
    adminFiles: [FileSchema],
    comments: [CommentSchema],
    deadline: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Assignment', AssignmentSchema);
