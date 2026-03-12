const jwt = require('jsonwebtoken');
const EmployeeUser = require('../models/EmployeeUser');

exports.protectEmployee = async (req, res, next) => {
    let token;
    if (req.headers.authorization?.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    if (!token) {
        return res.status(401).json({ success: false, message: 'Not authorized — no token' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.type !== 'employee') {
            return res.status(403).json({ success: false, message: 'Access denied — employee token required' });
        }
        req.employee = await EmployeeUser.findById(decoded.id);
        if (!req.employee) {
            return res.status(401).json({ success: false, message: 'Employee account not found' });
        }
        if (!req.employee.isActive) {
            return res.status(403).json({ success: false, message: 'Employee account is deactivated' });
        }
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Token invalid or expired' });
    }
};
