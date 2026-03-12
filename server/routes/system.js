const express = require('express');
const router = express.Router();
const Visitor = require('../models/Visitor');
const Settings = require('../models/Settings');
const Contact = require('../models/Contact');
const Project = require('../models/Project');
const Service = require('../models/Service');
const AdminUser = require('../models/AdminUser');
const ClientUser = require('../models/ClientUser');
const EmployeeUser = require('../models/EmployeeUser');
const Assignment = require('../models/Assignment');
const ClientProject = require('../models/ClientProject');
const ClientInvoice = require('../models/ClientInvoice');

// Track a visitor
router.post('/track-visitor', async (req, res) => {
    try {
        const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        let existing = await Visitor.findOne({ ip, date: { $gte: today } });
        if (!existing) {
            await Visitor.create({ ip, userAgent: req.headers['user-agent'] });
        }
        res.status(200).json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Get Dashboard Analytics
router.get('/dashboard-analytics', async (req, res) => {
    try {
        const [
            contacts, websiteProjects, services, 
            admins, clients, employees, assignments, clientProjects, invoices, visitors
        ] = await Promise.all([
            Contact.countDocuments(),
            Project.countDocuments(),
            Service.countDocuments(),
            AdminUser.countDocuments(),
            ClientUser.countDocuments(),
            EmployeeUser.countDocuments(),
            Assignment.countDocuments(),
            ClientProject.countDocuments(),
            ClientInvoice.countDocuments(),
            Visitor.countDocuments()
        ]);

        const recentContacts = await Contact.find().sort({ createdAt: -1 }).limit(5);

        res.json({
            success: true,
            data: {
                contacts, websiteProjects, services, 
                admins, clients, employees, assignments, 
                clientProjects, invoices, visitors,
                recentContacts
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Get Settings
router.get('/settings', async (req, res) => {
    try {
        let settings = await Settings.findOne({ isGlobal: true });
        if (!settings) {
            settings = await Settings.create({ isGlobal: true });
        }
        res.json({ success: true, data: settings });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Update Settings
router.put('/settings', async (req, res) => {
    try {
        let settings = await Settings.findOneAndUpdate(
            { isGlobal: true },
            { $set: req.body },
            { new: true, upsert: true }
        );
        res.json({ success: true, data: settings });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Notifications — unread contacts + proposals for admin
router.get('/notifications', async (req, res) => {
    try {
        const items = await Contact.find({ status: 'new' })
            .sort({ createdAt: -1 })
            .limit(20)
            .select('name email subject type createdAt status');
        const count = await Contact.countDocuments({ status: 'new' });
        res.json({ success: true, count, data: items });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Mark a notification as read
router.put('/notifications/:id/read', async (req, res) => {
    try {
        await Contact.findByIdAndUpdate(req.params.id, { status: 'read' });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ── Proposals — visitor proposals (type: proposal) ──
router.get('/proposals', async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;
        const filter = { type: 'proposal' };
        const total = await Contact.countDocuments(filter);
        const data = await Contact.find(filter)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(Number(limit));
        res.json({ success: true, total, data });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

router.delete('/proposals/:id', async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
