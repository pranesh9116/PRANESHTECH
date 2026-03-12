const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const { protect, authorize } = require('../middleware/auth');
const Project = require('../models/Project');

// @route  GET /api/projects
// @desc   Get all projects
// @access Public
router.get(
    '/',
    asyncHandler(async (req, res) => {
        const queryStr = { ...req.query };
        const reqQuery = { ...req.query };
        const removeFields = ['select', 'sort', 'page', 'limit'];
        removeFields.forEach((param) => delete reqQuery[param]);

        let query = Project.find(reqQuery);

        if (req.query.select) {
            const fields = req.query.select.split(',').join(' ');
            query = query.select(fields);
        }

        if (req.query.sort) {
            const sortBy = req.query.sort.split(',').join(' ');
            query = query.sort(sortBy);
        } else {
            query = query.sort('-createdAt');
        }

        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 20;
        const startIndex = (page - 1) * limit;
        const total = await Project.countDocuments(query);

        query = query.skip(startIndex).limit(limit);

        const projects = await query;

        res.json({
            success: true,
            count: projects.length,
            total,
            page,
            data: projects,
        });
    })
);

// @route  POST /api/projects
// @desc   Create new project
// @access Private (Admin)
router.post(
    '/',
    protect,
    authorize('admin'),
    asyncHandler(async (req, res) => {
        const project = await Project.create(req.body);
        res.status(201).json({ success: true, data: project });
    })
);

// @route  PUT /api/projects/:id
// @desc   Update project
// @access Private (Admin)
router.put(
    '/:id',
    protect,
    authorize('admin'),
    asyncHandler(async (req, res) => {
        let project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        project = await Project.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.json({ success: true, data: project });
    })
);

// @route  DELETE /api/projects/:id
// @desc   Delete project
// @access Private (Admin)
router.delete(
    '/:id',
    protect,
    authorize('admin'),
    asyncHandler(async (req, res) => {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        await project.deleteOne();
        res.json({ success: true, data: {} });
    })
);

module.exports = router;
