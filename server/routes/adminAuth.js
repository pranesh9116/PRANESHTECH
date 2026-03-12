const express = require('express');
const router = express.Router();
const { protectAdmin } = require('../middleware/adminAuth');
const ctrl = require('../controllers/adminAuthController');

// Public
router.post('/login', ctrl.login);

// Protected — admin only
router.get('/me', protectAdmin, ctrl.getMe);
router.put('/update-profile', protectAdmin, ctrl.updateProfile);
router.put('/change-password', protectAdmin, ctrl.changePassword);
router.get('/all', protectAdmin, ctrl.getAllAdmins);

module.exports = router;
