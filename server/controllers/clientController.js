const ClientProject = require('../models/ClientProject');
const ClientInvoice = require('../models/ClientInvoice');
const ClientMessageThread = require('../models/ClientMessageThread');
const ClientUser = require('../models/ClientUser');
const asyncHandler = require('../middleware/asyncHandler');

// ═══════════════════════════════════════════════
// DASHBOARD OVERVIEW
// ═══════════════════════════════════════════════

// GET /api/client/dashboard  — stats overview
exports.getDashboard = asyncHandler(async (req, res) => {
    const clientId = req.client._id;

    const [projects, invoices, threads] = await Promise.all([
        ClientProject.find({ client: clientId }),
        ClientInvoice.find({ client: clientId }),
        ClientMessageThread.find({ client: clientId }),
    ]);

    const totalProjects = projects.length;
    const activeTasks = projects.filter(p => p.status === 'active').length;
    const hoursLogged = projects.reduce((sum, p) => sum + (p.hoursLogged || 0), 0);
    const totalBalance = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
    const pendingInvoices = invoices.filter(i => i.status === 'pending').length;

    // Recent activity (last 5 events from messages + project updates)
    const recentActivity = [];
    invoices.slice(-3).reverse().forEach(inv => {
        recentActivity.push({ type: 'invoice', title: `Invoice ${inv.invoiceNumber} ${inv.status}`, subtitle: inv.description, time: inv.updatedAt });
    });
    threads.slice(-2).reverse().forEach(t => {
        const last = t.messages[t.messages.length - 1];
        if (last) recentActivity.push({ type: 'message', title: `New message from Pranesh`, subtitle: t.subject, time: last.createdAt });
    });
    recentActivity.sort((a, b) => new Date(b.time) - new Date(a.time));

    res.json({
        success: true,
        data: {
            totalProjects,
            hoursLogged,
            activeTasks,
            totalBalance,
            pendingInvoices,
            recentProjects: projects.slice(0, 3),
            recentActivity: recentActivity.slice(0, 5),
        }
    });
});

// ═══════════════════════════════════════════════
// CLIENT PROJECTS
// ═══════════════════════════════════════════════

// GET /api/client/projects
exports.getProjects = asyncHandler(async (req, res) => {
    const projects = await ClientProject.find({ client: req.client._id }).sort({ updatedAt: -1 });
    res.json({ success: true, count: projects.length, data: projects });
});

// GET /api/client/projects/:id
exports.getProject = asyncHandler(async (req, res) => {
    const project = await ClientProject.findOne({ _id: req.params.id, client: req.client._id });
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: project });
});

// POST /api/client/projects  (request new project)
exports.createProject = asyncHandler(async (req, res) => {
    const project = await ClientProject.create({ ...req.body, client: req.client._id });
    res.status(201).json({ success: true, data: project });
});

// PUT /api/client/projects/:id  (admin can update, client can only view — handled by roles)
exports.updateProject = asyncHandler(async (req, res) => {
    const project = await ClientProject.findOneAndUpdate(
        { _id: req.params.id, client: req.client._id },
        req.body,
        { new: true, runValidators: true }
    );
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: project });
});

// ═══════════════════════════════════════════════
// INVOICES
// ═══════════════════════════════════════════════

// GET /api/client/invoices
exports.getInvoices = asyncHandler(async (req, res) => {
    const filter = { client: req.client._id };
    if (req.query.status) filter.status = req.query.status;
    const invoices = await ClientInvoice.find(filter).sort({ billingDate: -1 });
    const totalBalance = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
    const recentPayments = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
    const pendingCount = invoices.filter(i => i.status === 'pending').length;
    res.json({ success: true, data: invoices, stats: { totalBalance, recentPayments, pendingCount } });
});

// PUT /api/client/invoices/:id/pay  (mark as paid — simplified for now)
exports.payInvoice = asyncHandler(async (req, res) => {
    const invoice = await ClientInvoice.findOneAndUpdate(
        { _id: req.params.id, client: req.client._id, status: 'pending' },
        { status: 'paid', paidAt: new Date() },
        { new: true }
    );
    if (!invoice) return res.status(404).json({ success: false, message: 'Invoice not found or already paid' });
    res.json({ success: true, data: invoice });
});

// ═══════════════════════════════════════════════
// MESSAGES
// ═══════════════════════════════════════════════

// GET /api/client/messages  — list all threads for this client
exports.getThreads = asyncHandler(async (req, res) => {
    const threads = await ClientMessageThread.find({ client: req.client._id }).sort({ lastMessageAt: -1 });
    res.json({ success: true, data: threads });
});

// GET /api/client/messages/:id  — get single thread with all messages  
exports.getThread = asyncHandler(async (req, res) => {
    const thread = await ClientMessageThread.findOne({ _id: req.params.id, client: req.client._id });
    if (!thread) return res.status(404).json({ success: false, message: 'Thread not found' });
    // Mark client messages as read
    thread.clientUnread = 0;
    await thread.save();
    res.json({ success: true, data: thread });
});

// POST /api/client/messages  — start new thread
exports.createThread = asyncHandler(async (req, res) => {
    const { subject, text } = req.body;
    const thread = await ClientMessageThread.create({
        client: req.client._id,
        subject: subject || 'New Inquiry',
        messages: [{ text, sender: 'client', senderName: req.client.name, read: false }],
        lastMessageAt: new Date(),
        adminUnread: 1,
    });
    res.status(201).json({ success: true, data: thread });
});

// POST /api/client/messages/:id/reply  — add message to thread
exports.replyThread = asyncHandler(async (req, res) => {
    const thread = await ClientMessageThread.findOne({ _id: req.params.id, client: req.client._id });
    if (!thread) return res.status(404).json({ success: false, message: 'Thread not found' });
    thread.messages.push({
        text: req.body.text,
        sender: 'client',
        senderName: req.client.name,
        read: false,
        createdAt: new Date(),
    });
    thread.lastMessageAt = new Date();
    thread.adminUnread = (thread.adminUnread || 0) + 1;
    await thread.save();
    res.json({ success: true, data: thread });
});

// ═══════════════════════════════════════════════
// SETTINGS — Profile Update (from clientAuthController already)
// ═══════════════════════════════════════════════

// GET /api/client/settings
exports.getSettings = asyncHandler(async (req, res) => {
    const client = await ClientUser.findById(req.client._id).select('-password');
    res.json({ success: true, data: client });
});

// PUT /api/client/settings
exports.updateSettings = asyncHandler(async (req, res) => {
    const { name, email, phone, company, notifications } = req.body;
    const client = await ClientUser.findByIdAndUpdate(
        req.client._id,
        { name, email, phone, company, notifications },
        { new: true, runValidators: true }
    ).select('-password');
    res.json({ success: true, data: client });
});

// ═══════════════════════════════════════════════
// ADMIN: Manage client's projects/invoices/messages
// ═══════════════════════════════════════════════

// POST /api/client/admin/projects  (admin creates project for client)
exports.adminCreateProject = asyncHandler(async (req, res) => {
    const project = await ClientProject.create(req.body);
    res.status(201).json({ success: true, data: project });
});

// PUT /api/client/admin/projects/:id  (admin updates any project)
exports.adminUpdateProject = asyncHandler(async (req, res) => {
    const project = await ClientProject.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: project });
});

// DELETE /api/client/admin/projects/:id
exports.adminDeleteProject = asyncHandler(async (req, res) => {
    await ClientProject.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {} });
});

// GET /api/client/admin/projects  (admin lists all client projects)
exports.adminGetAllProjects = asyncHandler(async (req, res) => {
    const projects = await ClientProject.find().populate('client', 'name email company').sort({ updatedAt: -1 });
    res.json({ success: true, data: projects });
});

// POST /api/client/admin/invoices  (admin creates invoice for client)
exports.adminCreateInvoice = asyncHandler(async (req, res) => {
    const count = await ClientInvoice.countDocuments();
    const invoiceNumber = req.body.invoiceNumber || `INV-${new Date().getFullYear()}-${String(count + 1).padStart(3, '0')}`;
    const invoice = await ClientInvoice.create({ ...req.body, invoiceNumber });
    res.status(201).json({ success: true, data: invoice });
});

// PUT /api/client/admin/invoices/:id
exports.adminUpdateInvoice = asyncHandler(async (req, res) => {
    const invoice = await ClientInvoice.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!invoice) return res.status(404).json({ success: false, message: 'Invoice not found' });
    res.json({ success: true, data: invoice });
});

// DELETE /api/client/admin/invoices/:id
exports.adminDeleteInvoice = asyncHandler(async (req, res) => {
    await ClientInvoice.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {} });
});

// GET /api/client/admin/invoices  (admin lists all invoices)
exports.adminGetAllInvoices = asyncHandler(async (req, res) => {
    const invoices = await ClientInvoice.find().populate('client', 'name email company').sort({ billingDate: -1 });
    res.json({ success: true, data: invoices });
});

// POST /api/client/admin/messages/:threadId/reply  (admin replies to client thread)
exports.adminReplyThread = asyncHandler(async (req, res) => {
    const thread = await ClientMessageThread.findById(req.params.threadId);
    if (!thread) return res.status(404).json({ success: false, message: 'Thread not found' });
    thread.messages.push({
        text: req.body.text,
        sender: 'admin',
        senderName: req.body.senderName || 'Pranesh Tech',
        read: false,
        createdAt: new Date(),
    });
    thread.lastMessageAt = new Date();
    thread.clientUnread = (thread.clientUnread || 0) + 1;
    await thread.save();
    res.json({ success: true, data: thread });
});

// GET /api/client/admin/messages  (admin lists all client threads)
exports.adminGetAllThreads = asyncHandler(async (req, res) => {
    const threads = await ClientMessageThread.find().populate('client', 'name email').sort({ lastMessageAt: -1 });
    res.json({ success: true, data: threads });
});

// DELETE /api/client/admin/messages/:id (admin lists all client threads)
exports.adminDeleteThread = asyncHandler(async (req, res) => {
    await ClientMessageThread.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {} });
});
