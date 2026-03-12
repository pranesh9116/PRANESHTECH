const EmployeeUser = require('../models/EmployeeUser');
const asyncHandler = require('../middleware/asyncHandler');

const sendToken = (employee, statusCode, res) => {
    const token = employee.getSignedJwt();
    employee.password = undefined;
    res.status(statusCode).json({
        success: true, token,
        user: {
            id: employee._id,
            name: employee.name,
            email: employee.email,
            avatar: employee.avatar,
            jobTitle: employee.jobTitle,
            skills: employee.skills,
            availability: employee.availability,
            type: 'employee',
        },
    });
};

// @route  POST /api/employee/auth/login
exports.login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
    }
    const employee = await EmployeeUser.findOne({ email }).select('+password');
    if (!employee) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    if (!employee.isActive) {
        return res.status(403).json({ success: false, message: 'Account is deactivated. Contact admin.' });
    }
    const match = await employee.matchPassword(password);
    if (!match) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    employee.lastLogin = new Date();
    await employee.save({ validateBeforeSave: false });
    sendToken(employee, 200, res);
});

// @route  GET /api/employee/auth/me
exports.getMe = asyncHandler(async (req, res) => {
    res.json({ success: true, user: { ...req.employee.toObject(), type: 'employee' } });
});

// @route  PUT /api/employee/auth/update-profile
exports.updateProfile = asyncHandler(async (req, res) => {
    const { name, jobTitle, skills, availability } = req.body;
    const employee = await EmployeeUser.findByIdAndUpdate(
        req.employee._id,
        { name, jobTitle, skills, availability },
        { new: true, runValidators: true }
    );
    res.json({ success: true, user: employee });
});

// @route  PUT /api/employee/auth/change-password
exports.changePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const employee = await EmployeeUser.findById(req.employee._id).select('+password');
    if (!(await employee.matchPassword(currentPassword))) {
        return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }
    employee.password = newPassword;
    await employee.save();
    sendToken(employee, 200, res);
});

// @route  GET /api/employee/auth/list  — admin view of all employees
exports.getAllEmployees = asyncHandler(async (req, res) => {
    const employees = await EmployeeUser.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: employees.length, data: employees });
});

// @route  POST /api/employee/auth/create  — admin creates employee
exports.createEmployee = asyncHandler(async (req, res) => {
    const { name, email, password, jobTitle, skills } = req.body;
    const existing = await EmployeeUser.findOne({ email });
    if (existing) {
        return res.status(400).json({ success: false, message: 'Email already in use' });
    }
    const employee = await EmployeeUser.create({
        name, email, password, jobTitle, skills,
        createdBy: req.admin?._id
    });
    res.status(201).json({ success: true, data: employee });
});

// @route  PUT /api/employee/auth/:id  — admin updates employee
exports.updateEmployee = asyncHandler(async (req, res) => {
    const employee = await EmployeeUser.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!employee) return res.status(404).json({ success: false, message: 'Employee not found' });
    res.json({ success: true, data: employee });
});

// @route  DELETE /api/employee/auth/:id  — admin deletes employee
exports.deleteEmployee = asyncHandler(async (req, res) => {
    const employee = await EmployeeUser.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ success: false, message: 'Employee not found' });
    res.json({ success: true, data: {} });
});
