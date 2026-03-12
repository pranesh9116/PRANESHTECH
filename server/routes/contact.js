const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const { protect, authorize } = require('../middleware/auth');
const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

// ─── Email transporter ────────────────────────────────────────────────────────
const createTransporter = () =>
    nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

// ─── @route  POST /api/contact ────────────────────────────────────────────────
router.post(
    '/',
    asyncHandler(async (req, res) => {
        const { name, email, phone, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ success: false, message: 'Name, email and message are required' });
        }

        // Save to DB
        const contact = await Contact.create({
            name,
            email,
            phone: phone || '',
            subject: subject || 'General Inquiry',
            message,
            ipAddress: req.ip,
            userAgent: req.headers['user-agent'],
        });

        // Send notification email (non-blocking)
        try {
            const transporter = createTransporter();
            await transporter.sendMail({
                from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
                to: process.env.FROM_EMAIL,
                subject: `New Contact: ${subject || 'General Inquiry'} from ${name}`,
                html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Subject:</strong> ${subject || 'General Inquiry'}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
            });
        } catch (emailErr) {
            console.warn('⚠️  Email not sent:', emailErr.message);
        }

        res.status(201).json({
            success: true,
            message: 'Your message has been received. We\'ll be in touch soon!',
            data: contact,
        });
    })
);

// ─── @route  GET /api/contact ─────────── Admin only ─────────────────────────
router.get(
    '/',
    protect,
    authorize('admin'),
    asyncHandler(async (req, res) => {
        const { status, page = 1, limit = 20 } = req.query;
        const filter = status ? { status } : {};
        const total = await Contact.countDocuments(filter);
        const contacts = await Contact.find(filter)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(Number(limit));

        res.json({ success: true, total, page: Number(page), data: contacts });
    })
);

// ─── @route  PUT /api/contact/:id ────────── Admin only ──────────────────────
router.put(
    '/:id',
    protect,
    authorize('admin'),
    asyncHandler(async (req, res) => {
        const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {
            new: true, runValidators: true,
        });
        if (!contact) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: contact });
    })
);

// ─── @route  DELETE /api/contact/:id ─────── Admin only ──────────────────────
router.delete(
    '/:id',
    protect,
    authorize('admin'),
    asyncHandler(async (req, res) => {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, message: 'Deleted' });
    })
);

module.exports = router;
