const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const { protectEmployee } = require('../middleware/employeeAuth');
const { protectAdmin } = require('../middleware/adminAuth');
const Assignment = require('../models/Assignment');
const EmployeeUser = require('../models/EmployeeUser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const dir = path.join(__dirname, '../uploads/assignments');
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: function (req, file, cb) {
        cb(null, req.params.id + '-' + Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// ── GET /api/employee/me ─── Get current employee's assignments
router.get('/me', protectEmployee, asyncHandler(async (req, res) => {
    const assignments = await Assignment.find({ employee: req.employee._id })
        .populate('project', 'title category desc accent gradient')
        .populate('assignedBy', 'name email')
        .sort({ updatedAt: -1 });
    res.json({ success: true, data: assignments });
})
);

// ── GET /api/employee/assignments ─── Admin: get all assignments
router.get('/assignments', protectAdmin, asyncHandler(async (req, res) => {
    const assignments = await Assignment.find()
        .populate('project', 'title category')
        .populate('employee', 'name email avatar')
        .populate('assignedBy', 'name')
        .sort({ updatedAt: -1 });
    res.json({ success: true, data: assignments });
})
);

// ── POST /api/employee/assignments ─── Admin: create assignment
router.post('/assignments', protectAdmin, asyncHandler(async (req, res) => {
    const { project, employee, instructions, tasks, deadline, phase, adminFiles } = req.body;
    const assignment = await Assignment.create({
        project, employee, instructions, tasks, deadline, phase, adminFiles,
        assignedBy: req.admin._id
    });
    await assignment.populate('project', 'title category');
    await assignment.populate('employee', 'name email');
    res.status(201).json({ success: true, data: assignment });
})
);

// ── PUT /api/employee/assignments/:id ─── Admin: update assignment
router.put('/assignments/:id', protectAdmin, asyncHandler(async (req, res) => {
    const assignment = await Assignment.findByIdAndUpdate(req.params.id, req.body, {
        new: true, runValidators: true
    }).populate('project', 'title category').populate('employee', 'name email');
    if (!assignment) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: assignment });
})
);

// ── DELETE /api/employee/assignments/:id ─── Admin: delete assignment
router.delete('/assignments/:id', protectAdmin, asyncHandler(async (req, res) => {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ success: false, message: 'Not found' });
    await assignment.deleteOne();
    res.json({ success: true, data: {} });
})
);

// ── GET /api/employee/assignments/:id ─── Get single assignment (Employee/Admin flex)
router.get('/assignments/:id', protectEmployee, asyncHandler(async (req, res) => {
    const assignment = await Assignment.findById(req.params.id)
        .populate('project')
        .populate('employee', 'name email avatar')
        .populate('assignedBy', 'name email');
    if (!assignment) return res.status(404).json({ success: false, message: 'Not found' });
    // Employees can only access their own
    if (String(assignment.employee._id) !== String(req.employee._id)) {
        return res.status(403).json({ success: false, message: 'Access denied' });
    }
    res.json({ success: true, data: assignment });
})
);

// ── POST /api/employee/assignments/:id/comment ─── Add comment
router.post('/assignments/:id/comment', protectEmployee, asyncHandler(async (req, res) => {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ success: false, message: 'Not found' });
    assignment.comments.push({
        text: req.body.text,
        from: 'employee',
        senderName: req.employee.name,
        createdAt: new Date()
    });
    await assignment.save();
    res.json({ success: true, data: assignment });
})
);

// ── PUT /api/employee/assignments/:id/status ─── Employee: update status / task
router.put('/assignments/:id/status', protectEmployee, asyncHandler(async (req, res) => {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ success: false, message: 'Not found' });
    if (req.body.status) assignment.status = req.body.status;
    if (req.body.phase) assignment.phase = req.body.phase;
    if (req.body.tasks) assignment.tasks = req.body.tasks;
    await assignment.save();
    res.json({ success: true, data: assignment });
})
);

// ── POST /api/employee/assignments/:id/files ─── Employee: upload file
router.post('/assignments/:id/files', protectEmployee, upload.array('files'), asyncHandler(async (req, res) => {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ success: false, message: 'Not found' });

    if (req.files) {
        req.files.forEach(file => {
            assignment.employeeFiles.push({
                name: file.originalname,
                url: `/uploads/assignments/${file.filename}`,
                size: (file.size / 1024).toFixed(2) + ' KB',
                uploadedBy: 'employee',
                uploadedAt: new Date()
            });
        });
        await assignment.save();
    }
    res.json({ success: true, data: assignment });
})
);

// ── GET /api/employee/list ─── Admin: list all employees
router.get('/list', protectAdmin, asyncHandler(async (req, res) => {
    const employees = await EmployeeUser.find().select('-password');
    res.json({ success: true, data: employees });
})
);

module.exports = router;
