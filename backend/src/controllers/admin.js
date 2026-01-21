const prisma = require('../prisma/client');
const bcrypt = require('bcryptjs');

// --- Students ---
const createStudent = async (req, res) => {
    const { username, password, name, courseId } = req.body;
    try {
        const passwordHash = await bcrypt.hash(password, 10);
        const result = await prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: { username, passwordHash, role: 'STUDENT' },
            });
            return await tx.student.create({
                data: { userId: user.id, name, courseId },
            });
        });
        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getStudents = async (req, res) => {
    const students = await prisma.student.findMany({
        include: { user: true, course: true },
    });
    res.json(students);
};

const updateStudent = async (req, res) => {
    const { id } = req.params;
    const { name, courseId } = req.body;
    try {
        const student = await prisma.student.update({
            where: { id },
            data: { name, courseId },
        });
        res.json(student);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const deleteStudent = async (req, res) => {
    const { id } = req.params;
    try {
        const student = await prisma.student.findUnique({ where: { id } });
        if (student) {
            await prisma.user.delete({ where: { id: student.userId } });
        }
        res.json({ message: 'Student deleted' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// --- Teachers ---
const createTeacher = async (req, res) => {
    const { username, password, name } = req.body;
    try {
        const passwordHash = await bcrypt.hash(password, 10);
        const result = await prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: { username, passwordHash, role: 'TEACHER' },
            });
            return await tx.teacher.create({
                data: { userId: user.id, name },
            });
        });
        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getTeachers = async (req, res) => {
    const teachers = await prisma.teacher.findMany({
        include: { user: true },
    });
    res.json(teachers);
};

const deleteTeacher = async (req, res) => {
    const { id } = req.params;
    try {
        const teacher = await prisma.teacher.findUnique({ where: { id } });
        if (teacher) {
            await prisma.user.delete({ where: { id: teacher.userId } });
        }
        res.json({ message: 'Teacher deleted' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// --- Courses ---
const createCourse = async (req, res) => {
    const { name } = req.body;
    try {
        const course = await prisma.course.create({ data: { name } });
        res.status(201).json(course);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getCourses = async (req, res) => {
    const courses = await prisma.course.findMany({
        include: { subjects: true },
    });
    res.json(courses);
};

const deleteCourse = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.course.delete({ where: { id } });
        res.json({ message: 'Course deleted' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// --- Subjects ---
const createSubject = async (req, res) => {
    const { name, courseId, teacherId } = req.body;
    try {
        const subject = await prisma.subject.create({
            data: { name, courseId, teacherId },
        });
        res.status(201).json(subject);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getSubjects = async (req, res) => {
    const subjects = await prisma.subject.findMany({
        include: { course: true, teacher: true },
    });
    res.json(subjects);
};

const updateSubject = async (req, res) => {
    const { id } = req.params;
    const { name, courseId, teacherId } = req.body;
    try {
        const subject = await prisma.subject.update({
            where: { id },
            data: { name, courseId, teacherId },
        });
        res.json(subject);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const deleteSubject = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.subject.delete({ where: { id } });
        res.json({ message: 'Subject deleted' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    createStudent, getStudents, updateStudent, deleteStudent,
    createTeacher, getTeachers, deleteTeacher,
    createCourse, getCourses, deleteCourse,
    createSubject, getSubjects, updateSubject, deleteSubject,
};
