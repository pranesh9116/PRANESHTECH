const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const { protect, authorize } = require('../middleware/auth');
const Service = require('../models/Service');

// ─── @route  GET /api/services ───────── Public ──────────────────────────────
router.get(
    '/',
    asyncHandler(async (req, res) => {
        const services = await Service.find({ isActive: true }).sort({ order: 1 });
        res.json({ success: true, count: services.length, data: services });
    })
);

// ─── @route  GET /api/services/:id ───── Public ──────────────────────────────
router.get(
    '/:id',
    asyncHandler(async (req, res) => {
        const service = await Service.findById(req.params.id);
        if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
        res.json({ success: true, data: service });
    })
);

// ─── @route  POST /api/services ──────── Admin only ──────────────────────────
router.post(
    '/',
    protect,
    authorize('admin'),
    asyncHandler(async (req, res) => {
        const service = await Service.create(req.body);
        res.status(201).json({ success: true, data: service });
    })
);

// ─── @route  PUT /api/services/:id ───── Admin only ──────────────────────────
router.put(
    '/:id',
    protect,
    authorize('admin'),
    asyncHandler(async (req, res) => {
        const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
            new: true, runValidators: true,
        });
        if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
        res.json({ success: true, data: service });
    })
);

// ─── @route  DELETE /api/services/:id ── Admin only ──────────────────────────
router.delete(
    '/:id',
    protect,
    authorize('admin'),
    asyncHandler(async (req, res) => {
        const service = await Service.findByIdAndDelete(req.params.id);
        if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
        res.json({ success: true, message: 'Service deleted' });
    })
);

module.exports = router;
