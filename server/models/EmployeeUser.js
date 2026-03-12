const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const EmployeeUserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            maxlength: [60, 'Name cannot exceed 60 characters'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [8, 'Password must be at least 8 characters'],
            select: false,
        },
        avatar: { type: String, default: '' },
        jobTitle: { type: String, default: 'Developer' },
        skills: { type: [String], default: [] },
        availability: {
            type: String,
            enum: ['available', 'busy', 'on-leave'],
            default: 'available',
        },
        isActive: { type: Boolean, default: true },
        lastLogin: { type: Date },
        // Reference to the admin who created this employee
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'AdminUser',
        },
    },
    { timestamps: true }
);

EmployeeUserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

EmployeeUserSchema.methods.matchPassword = async function (entered) {
    return await bcrypt.compare(entered, this.password);
};

EmployeeUserSchema.methods.getSignedJwt = function () {
    return jwt.sign(
        { id: this._id, type: 'employee' },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );
};

module.exports = mongoose.model('EmployeeUser', EmployeeUserSchema);
