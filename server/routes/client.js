const express = require('express');
const router = express.Router();
const { protectClient } = require('../middleware/clientAuth');
const { protectAdmin } = require('../middleware/adminAuth');
const ctrl = require('../controllers/clientController');

// ── Client: Dashboard overview
router.get('/dashboard', protectClient, ctrl.getDashboard);

// ── Client: Projects
router.get('/projects', protectClient, ctrl.getProjects);
router.get('/projects/:id', protectClient, ctrl.getProject);
router.post('/projects', protectClient, ctrl.createProject);
router.put('/projects/:id', protectClient, ctrl.updateProject);

// ── Client: Invoices
router.get('/invoices', protectClient, ctrl.getInvoices);
router.put('/invoices/:id/pay', protectClient, ctrl.payInvoice);

// ── Client: Messages
router.get('/messages', protectClient, ctrl.getThreads);
router.get('/messages/:id', protectClient, ctrl.getThread);
router.post('/messages', protectClient, ctrl.createThread);
router.post('/messages/:id/reply', protectClient, ctrl.replyThread);

// ── Client: Settings
router.get('/settings', protectClient, ctrl.getSettings);
router.put('/settings', protectClient, ctrl.updateSettings);

// ── Admin: Manage client data
router.get('/admin/projects', protectAdmin, ctrl.adminGetAllProjects);
router.post('/admin/projects', protectAdmin, ctrl.adminCreateProject);
router.put('/admin/projects/:id', protectAdmin, ctrl.adminUpdateProject);
router.delete('/admin/projects/:id', protectAdmin, ctrl.adminDeleteProject);

router.get('/admin/invoices', protectAdmin, ctrl.adminGetAllInvoices);
router.post('/admin/invoices', protectAdmin, ctrl.adminCreateInvoice);
router.put('/admin/invoices/:id', protectAdmin, ctrl.adminUpdateInvoice);
router.delete('/admin/invoices/:id', protectAdmin, ctrl.adminDeleteInvoice);

router.get('/admin/messages', protectAdmin, ctrl.adminGetAllThreads);
router.post('/admin/messages/:threadId/reply', protectAdmin, ctrl.adminReplyThread);
router.delete('/admin/messages/:id', protectAdmin, ctrl.adminDeleteThread);

module.exports = router;
