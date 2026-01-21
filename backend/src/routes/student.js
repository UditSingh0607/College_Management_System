const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const studentController = require('../controllers/student');

router.use(authenticate);
router.use(authorize(['STUDENT']));

router.get('/details', studentController.getMyDetails);
router.get('/attendance', studentController.getMyAttendance);
router.get('/marks', studentController.getMyMarks);

module.exports = router;
