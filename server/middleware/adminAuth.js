const jwt = require('jsonwebtoken');
const AdminUser = require('../models/AdminUser');

// Verify admin JWT and attach admin to req
exports.protectAdmin = async (req, res, next) => {
    let token;
    if (req.headers.authorization?.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    if (!token) {
        return res.status(401).json({ success: false, message: 'Not authorized — no token' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.type !== 'admin') {
            return res.status(403).json({ success: false, message: 'Access denied — admin token required' });
        }
        req.admin = await AdminUser.findById(decoded.id);
        if (!req.admin) {
            return res.status(401).json({ success: false, message: 'Admin account not found' });
        }
        if (!req.admin.isActive) {
            return res.status(403).json({ success: false, message: 'Admin account is deactivated' });
        }
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Token invalid or expired' });
    }
};

// Check admin has specific permission (optional granular control)
exports.requirePermission = (permission) => (req, res, next) => {
    if (!req.admin.permissions.includes(permission)) {
        return res.status(403).json({
            success: false,
            message: `Missing permission: ${permission}`,
        });
    }
    next();
};
