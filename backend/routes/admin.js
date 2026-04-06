const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { auth, isAdmin } = require('../middleware/authMiddleware');

router.use(auth);
router.use(isAdmin);

router.get('/employees', adminController.getRegistrations);
router.get('/registrations', adminController.getRegistrations);
router.put('/approve/:id', adminController.approveEmployee);
router.patch('/approve/:id', adminController.approveEmployee);
router.post('/tasks', adminController.assignTask);
router.post('/assign-task', adminController.assignTask);
router.get('/tasks', adminController.getTasks);

module.exports = router;
