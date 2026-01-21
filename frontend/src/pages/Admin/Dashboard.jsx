import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { Users, BookOpen, GraduationCap, Layers } from 'lucide-react';
import StudentManagement from './StudentManagement';
import TeacherManagement from './TeacherManagement';
import CourseManagement from './CourseManagement';
import SubjectManagement from './SubjectManagement';

const AdminDashboard = () => {
    const links = [
        { path: '/admin/students', label: 'Students', icon: <GraduationCap size={18} /> },
        { path: '/admin/teachers', label: 'Teachers', icon: <Users size={18} /> },
        { path: '/admin/courses', label: 'Courses', icon: <BookOpen size={18} /> },
        { path: '/admin/subjects', label: 'Subjects', icon: <Layers size={18} /> },
    ];

    return (
        <div className="dashboard-layout">
            <Sidebar role="Admin" links={links} />
            <div className="main-content">
                <Routes>
                    <Route path="students" element={<StudentManagement />} />
                    <Route path="teachers" element={<TeacherManagement />} />
                    <Route path="courses" element={<CourseManagement />} />
                    <Route path="subjects" element={<SubjectManagement />} />
                    <Route path="/" element={<Navigate to="students" replace />} />
                </Routes>
            </div>
        </div>
    );
};

export default AdminDashboard;
