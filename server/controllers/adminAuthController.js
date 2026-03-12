const AdminUser = require('../models/AdminUser');
const asyncHandler = require('../middleware/asyncHandler');

const sendToken = (admin, statusCode, res) => {
    const token = admin.getSignedJwt();
    admin.password = undefined; // strip before sending
    res.status(statusCode).json({
        success: true, token,
        user: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            avatar: admin.avatar,
            permissions: admin.permissions,
            type: 'admin',
        },
    });
};

// @route  POST /api/admin/auth/login
exports.login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
    }
    const admin = await AdminUser.findOne({ email }).select('+password');
    if (!admin) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    if (!admin.isActive) {
        return res.status(403).json({ success: false, message: 'Account is deactivated' });
    }
    const match = await admin.matchPassword(password);
    if (!match) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    admin.lastLogin = new Date();
    await admin.save({ validateBeforeSave: false });
    sendToken(admin, 200, res);
});

// @route  GET /api/admin/auth/me
exports.getMe = asyncHandler(async (req, res) => {
    res.json({ success: true, user: { ...req.admin.toObject(), type: 'admin' } });
});

// @route  PUT /api/admin/auth/update-profile
exports.updateProfile = asyncHandler(async (req, res) => {
    const { name, email } = req.body;
    const admin = await AdminUser.findByIdAndUpdate(
        req.admin._id,
        { name, email },
        { new: true, runValidators: true }
    );
    res.json({ success: true, user: admin });
});

// @route  PUT /api/admin/auth/change-password
exports.changePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const admin = await AdminUser.findById(req.admin._id).select('+password');
    if (!(await admin.matchPassword(currentPassword))) {
        return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }
    admin.password = newPassword;
    await admin.save();
    sendToken(admin, 200, res);
});

// @route  GET /api/admin/auth/all  — list all admin accounts
exports.getAllAdmins = asyncHandler(async (req, res) => {
    const admins = await AdminUser.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: admins.length, data: admins });
});
