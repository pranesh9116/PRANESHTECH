const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const TeamMember = require('../models/TeamMember');
const Testimonial = require('../models/Testimonial');

// ── TEAM PHOTO UPLOAD ─────────────────────────────────────────────────────────

// Ensure upload directory exists
const uploadDir = path.join(__dirname, '../uploads/team');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        cb(null, `team-${Date.now()}${ext}`);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
    fileFilter: (req, file, cb) => {
        const allowed = /jpeg|jpg|png|gif|webp/;
        const ok = allowed.test(path.extname(file.originalname).toLowerCase()) &&
                   allowed.test(file.mimetype);
        ok ? cb(null, true) : cb(new Error('Only image files are allowed (jpg, png, gif, webp)'));
    },
});

// POST /api/site/team/upload-photo
router.post('/team/upload-photo', upload.single('photo'), (req, res) => {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
    const url = `/uploads/team/${req.file.filename}`;
    res.json({ success: true, url });
});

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
