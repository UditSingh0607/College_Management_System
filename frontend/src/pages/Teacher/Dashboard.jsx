import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { BookOpen } from 'lucide-react';
import MySubjects from './MySubjects';
import SubjectDetails from './SubjectDetails';

const TeacherDashboard = () => {
    const links = [
        { path: '/teacher/subjects', label: 'My Subjects', icon: <BookOpen size={18} /> },
    ];

    return (
        <div className="dashboard-layout">
            <Sidebar role="Teacher" links={links} />
            <div className="main-content">
                <Routes>
                    <Route path="subjects" element={<MySubjects />} />
                    <Route path="subjects/:subjectId" element={<SubjectDetails />} />
                    <Route path="/" element={<Navigate to="subjects" replace />} />
                </Routes>
            </div>
        </div>
    );
};

export default TeacherDashboard;
