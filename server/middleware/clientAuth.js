const jwt = require('jsonwebtoken');
const ClientUser = require('../models/ClientUser');

exports.protectClient = async (req, res, next) => {
    let token;
    if (req.headers.authorization?.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    if (!token) {
        return res.status(401).json({ success: false, message: 'Not authorized — no token' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.type !== 'client') {
            return res.status(403).json({ success: false, message: 'Access denied — client token required' });
        }
        req.client = await ClientUser.findById(decoded.id);
        if (!req.client) {
            return res.status(401).json({ success: false, message: 'Client account not found' });
        }
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Token invalid or expired' });
    }
};
