const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const adminController = require('../controllers/admin');

router.use(authenticate);
router.use(authorize(['ADMIN']));

// Students
router.post('/students', adminController.createStudent);
router.get('/students', adminController.getStudents);
router.put('/students/:id', adminController.updateStudent);
router.delete('/students/:id', adminController.deleteStudent);

// Teachers
router.post('/teachers', adminController.createTeacher);
router.get('/teachers', adminController.getTeachers);
router.delete('/teachers/:id', adminController.deleteTeacher);

// Courses
router.post('/courses', adminController.createCourse);
router.get('/courses', adminController.getCourses);
router.delete('/courses/:id', adminController.deleteCourse);

// Subjects
router.post('/subjects', adminController.createSubject);
router.get('/subjects', adminController.getSubjects);
router.put('/subjects/:id', adminController.updateSubject);
router.delete('/subjects/:id', adminController.deleteSubject);

module.exports = router;
