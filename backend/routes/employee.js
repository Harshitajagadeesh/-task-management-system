const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');
const { auth, isEmployee } = require('../middleware/authMiddleware');


// All routes require authentication and employee role
router.use(auth);
router.use(isEmployee);

router.get('/tasks', employeeController.getTasks);
router.put('/tasks/:id', employeeController.updateTaskStatus);

module.exports = router;
