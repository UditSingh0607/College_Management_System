const prisma = require('../prisma/client');

const getMySubjects = async (req, res) => {
    const teacher = await prisma.teacher.findUnique({
        where: { userId: req.user.id },
    });

    if (!teacher) return res.status(404).json({ error: 'Teacher not found' });

    const subjects = await prisma.subject.findMany({
        where: { teacherId: teacher.id },
        include: { course: true },
    });
    res.json(subjects);
};

const getSubjectStudents = async (req, res) => {
    const { subjectId } = req.params;
    const teacher = await prisma.teacher.findUnique({
        where: { userId: req.user.id },
    });

    const subject = await prisma.subject.findUnique({
        where: { id: subjectId },
    });

    if (!subject || subject.teacherId !== teacher.id) {
        return res.status(403).json({ error: 'Not authorized for this subject' });
    }

    const students = await prisma.student.findMany({
        where: { courseId: subject.courseId },
        include: {
            user: { select: { username: true } },
            attendance: { where: { subjectId: subjectId } },
            marks: { where: { subjectId: subjectId } },
        },
    });
    res.json(students);
};

const markAttendance = async (req, res) => {
    const { subjectId, studentId, present, date } = req.body;
    const teacher = await prisma.teacher.findUnique({
        where: { userId: req.user.id },
    });

    const subject = await prisma.subject.findUnique({
        where: { id: subjectId },
    });

    if (!subject || subject.teacherId !== teacher.id) {
        return res.status(403).json({ error: 'Not authorized for this subject' });
    }

    try {
        const attendance = await prisma.attendance.create({
            data: {
                studentId,
                subjectId,
                present,
                date: date ? new Date(date) : new Date(),
            },
        });
        res.status(201).json(attendance);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const enterMarks = async (req, res) => {
    const { subjectId, studentId, marks } = req.body;
    const teacher = await prisma.teacher.findUnique({
        where: { userId: req.user.id },
    });

    const subject = await prisma.subject.findUnique({
        where: { id: subjectId },
    });

    if (!subject || subject.teacherId !== teacher.id) {
        return res.status(403).json({ error: 'Not authorized for this subject' });
    }

    try {
        const markEntry = await prisma.marks.upsert({
            where: {
                // Since we don't have a unique constraint on studentId + subjectId in schema.prisma,
                // we'll find first and update or create.
                // Wait, I should probably add a unique constraint in schema.prisma for Marks and Attendance (maybe by day).
                // For now, I'll just create or find and update if I can find a way to identify it.
                // I'll just use findFirst and update if exists, else create.
                id: (await prisma.marks.findFirst({ where: { studentId, subjectId } }))?.id || '00000000-0000-0000-0000-000000000000',
            },
            update: { marks: parseFloat(marks) },
            create: { studentId, subjectId, marks: parseFloat(marks) },
        });
        res.json(markEntry);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = { getMySubjects, getSubjectStudents, markAttendance, enterMarks };
