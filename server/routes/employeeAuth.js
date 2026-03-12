const express = require('express');
const router = express.Router();
const { protectEmployee } = require('../middleware/employeeAuth');
const { protectAdmin } = require('../middleware/adminAuth');
const ctrl = require('../controllers/employeeAuthController');

// Employee self-service
router.post('/login', ctrl.login);
router.get('/me', protectEmployee, ctrl.getMe);
router.put('/update-profile', protectEmployee, ctrl.updateProfile);
router.put('/change-password', protectEmployee, ctrl.changePassword);

// Admin: CRUD on employees
router.get('/list', protectAdmin, ctrl.getAllEmployees);
router.post('/create', protectAdmin, ctrl.createEmployee);
router.put('/:id', protectAdmin, ctrl.updateEmployee);
router.delete('/:id', protectAdmin, ctrl.deleteEmployee);

module.exports = router;
