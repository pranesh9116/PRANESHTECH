const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const AdminUserSchema = new mongoose.Schema(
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
        isActive: { type: Boolean, default: true },
        lastLogin: { type: Date },
        // Admin-specific permissions
        permissions: {
            type: [String],
            default: ['contacts', 'services', 'projects', 'blog', 'users', 'employees', 'settings'],
        },
    },
    { timestamps: true }
);

AdminUserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

AdminUserSchema.methods.matchPassword = async function (entered) {
    return await bcrypt.compare(entered, this.password);
};

AdminUserSchema.methods.getSignedJwt = function () {
    return jwt.sign(
        { id: this._id, type: 'admin' },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );
};

module.exports = mongoose.model('AdminUser', AdminUserSchema);
