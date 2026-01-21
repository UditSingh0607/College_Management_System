const prisma = require('../prisma/client');

const getMyAttendance = async (req, res) => {
    const student = await prisma.student.findUnique({
        where: { userId: req.user.id },
    });

    if (!student) return res.status(404).json({ error: 'Student not found' });

    const attendance = await prisma.attendance.findMany({
        where: { studentId: student.id },
        include: { subject: true },
    });

    // Calculate percentage per subject
    const subjects = await prisma.subject.findMany({
        where: { courseId: student.courseId },
    });

    const subjectStats = subjects.map(sub => {
        const subAttendance = attendance.filter(a => a.subjectId === sub.id);
        const total = subAttendance.length;
        const present = subAttendance.filter(a => a.present).length;
        const percentage = total > 0 ? (present / total) * 100 : 0;

        return {
            id: sub.id,
            name: sub.name,
            total,
            present,
            percentage: percentage.toFixed(2),
            status: percentage >= 75 ? 'Eligible' : 'Not Eligible for Exam'
        };
    });

    res.json(subjectStats);
};

const getMyMarks = async (req, res) => {
    const student = await prisma.student.findUnique({
        where: { userId: req.user.id },
    });

    if (!student) return res.status(404).json({ error: 'Student not found' });

    const marks = await prisma.marks.findMany({
        where: { studentId: student.id },
        include: { subject: true },
    });
    res.json(marks);
};

const getMyDetails = async (req, res) => {
    const student = await prisma.student.findUnique({
        where: { userId: req.user.id },
        include: { course: true, user: { select: { username: true } } },
    });
    res.json(student);
};

module.exports = { getMyAttendance, getMyMarks, getMyDetails };
