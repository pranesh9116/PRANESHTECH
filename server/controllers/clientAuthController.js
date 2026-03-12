const ClientUser = require('../models/ClientUser');
const asyncHandler = require('../middleware/asyncHandler');

const sendToken = (client, statusCode, res) => {
    const token = client.getSignedJwt();
    client.password = undefined;
    res.status(statusCode).json({
        success: true, token,
        user: {
            id: client._id,
            name: client.name,
            email: client.email,
            avatar: client.avatar,
            phone: client.phone,
            company: client.company,
            isVerified: client.isVerified,
            type: 'client',
        },
    });
};

// @route  POST /api/client/auth/register
exports.register = asyncHandler(async (req, res) => {
    const { name, email, password, phone, company } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
    }
    const existing = await ClientUser.findOne({ email });
    if (existing) {
        return res.status(400).json({ success: false, message: 'Email already in use' });
    }
    const client = await ClientUser.create({ name, email, password, phone, company });
    sendToken(client, 201, res);
});

// @route  POST /api/client/auth/login
exports.login = asyncHandler(async (req, res) => {
    let { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
    }
    
    // Clean up input
    email = email.trim().toLowerCase();
    
    const client = await ClientUser.findOne({ email }).select('+password');
    if (!client) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const match = await client.matchPassword(password);
    if (!match) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    
    client.lastLogin = new Date();
    await client.save({ validateBeforeSave: false });
    sendToken(client, 200, res);
});

// @route  GET /api/client/auth/me
exports.getMe = asyncHandler(async (req, res) => {
    res.json({ success: true, user: { ...req.client.toObject(), type: 'client' } });
});

// @route  PUT /api/client/auth/update-profile
exports.updateProfile = asyncHandler(async (req, res) => {
    const { name, email, phone, company } = req.body;
    const client = await ClientUser.findByIdAndUpdate(
        req.client._id,
        { name, email, phone, company },
        { new: true, runValidators: true }
    );
    res.json({ success: true, user: client });
});

// @route  PUT /api/client/auth/change-password
exports.changePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const client = await ClientUser.findById(req.client._id).select('+password');
    if (!(await client.matchPassword(currentPassword))) {
        return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }
    client.password = newPassword;
    await client.save();
    sendToken(client, 200, res);
});

// @route  GET /api/client/auth/all  — admin can list clients
exports.getAllClients = asyncHandler(async (req, res) => {
    const clients = await ClientUser.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: clients.length, data: clients });
});

// @route  POST /api/client/auth/create  — admin creates client
exports.adminCreateClient = asyncHandler(async (req, res) => {
    const { name, email, password, phone, company } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
    }
    const existing = await ClientUser.findOne({ email });
    if (existing) return res.status(400).json({ success: false, message: 'Email already in use' });
    const client = await ClientUser.create({ name, email, password, phone, company, isVerified: true });
    client.password = undefined;
    res.status(201).json({ success: true, data: client });
});

// @route  PUT /api/client/auth/:id  — admin updates any client
exports.adminUpdateClient = asyncHandler(async (req, res) => {
    const update = { ...req.body };
    if (update.password) {
        const client = await ClientUser.findById(req.params.id);
        if (!client) return res.status(404).json({ success: false, message: 'Client not found' });
        client.password = update.password;
        delete update.password;
        await client.save();
    }
    const client = await ClientUser.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true }).select('-password');
    if (!client) return res.status(404).json({ success: false, message: 'Client not found' });
    res.json({ success: true, data: client });
});

// @route  DELETE /api/client/auth/:id  — admin deletes client
exports.adminDeleteClient = asyncHandler(async (req, res) => {
    const client = await ClientUser.findByIdAndDelete(req.params.id);
    if (!client) return res.status(404).json({ success: false, message: 'Client not found' });
    res.json({ success: true, data: {} });
});
