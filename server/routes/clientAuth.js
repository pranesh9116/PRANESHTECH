const express = require('express');
const router = express.Router();
const { protectClient } = require('../middleware/clientAuth');
const { protectAdmin } = require('../middleware/adminAuth');
const ctrl = require('../controllers/clientAuthController');

// Public
router.post('/register', ctrl.register);
router.post('/login', ctrl.login);

// Protected — client self-service
router.get('/me', protectClient, ctrl.getMe);
router.put('/update-profile', protectClient, ctrl.updateProfile);
router.put('/change-password', protectClient, ctrl.changePassword);

// Admin — CRUD on all clients
router.get('/all', protectAdmin, ctrl.getAllClients);
router.post('/create', protectAdmin, ctrl.adminCreateClient);
router.put('/:id', protectAdmin, ctrl.adminUpdateClient);
router.delete('/:id', protectAdmin, ctrl.adminDeleteClient);

module.exports = router;
