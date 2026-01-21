const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const teacherController = require('../controllers/teacher');

router.use(authenticate);
router.use(authorize(['TEACHER']));

router.get('/subjects', teacherController.getMySubjects);
router.get('/subjects/:subjectId/students', teacherController.getSubjectStudents);
router.post('/attendance', teacherController.markAttendance);
router.post('/marks', teacherController.enterMarks);

module.exports = router;
