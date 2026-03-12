const express = require('express');
const router = express.Router();
const TeamMember = require('../models/TeamMember');
const Testimonial = require('../models/Testimonial');

// ── TEAM MEMBERS ─────────────────────────────────────────────────────────────

// GET all team members
router.get('/team', async (req, res) => {
    try {
        const members = await TeamMember.find({ isActive: true }).sort({ order: 1 });
        res.json({ success: true, data: members });
    } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// GET all (including inactive) - admin
router.get('/team/all', async (req, res) => {
    try {
        const members = await TeamMember.find().sort({ order: 1, createdAt: 1 });
        res.json({ success: true, data: members });
    } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// POST create team member
router.post('/team', async (req, res) => {
    try {
        const member = await TeamMember.create(req.body);
        res.status(201).json({ success: true, data: member });
    } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// PUT update team member
router.put('/team/:id', async (req, res) => {
    try {
        const member = await TeamMember.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!member) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: member });
    } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// DELETE team member
router.delete('/team/:id', async (req, res) => {
    try {
        await TeamMember.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Deleted' });
    } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// ── TESTIMONIALS ─────────────────────────────────────────────────────────────

// GET all active testimonials (public)
router.get('/testimonials', async (req, res) => {
    try {
        const items = await Testimonial.find({ isActive: true }).sort({ order: 1 });
        res.json({ success: true, data: items });
    } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// GET all (admin)
router.get('/testimonials/all', async (req, res) => {
    try {
        const items = await Testimonial.find().sort({ order: 1, createdAt: 1 });
        res.json({ success: true, data: items });
    } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// POST create
router.post('/testimonials', async (req, res) => {
    try {
        const item = await Testimonial.create(req.body);
        res.status(201).json({ success: true, data: item });
    } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// PUT update
router.put('/testimonials/:id', async (req, res) => {
    try {
        const item = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!item) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: item });
    } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// DELETE
router.delete('/testimonials/:id', async (req, res) => {
    try {
        await Testimonial.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Deleted' });
    } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;
