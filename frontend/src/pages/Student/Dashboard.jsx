import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { Calendar, FileText } from 'lucide-react';
import MyAttendance from './MyAttendance';
import MyMarks from './MyMarks';

const StudentDashboard = () => {
    const links = [
        { path: '/student/attendance', label: 'My Attendance', icon: <Calendar size={18} /> },
        { path: '/student/marks', label: 'My Marks', icon: <FileText size={18} /> },
    ];

    return (
        <div className="dashboard-layout">
            <Sidebar role="Student" links={links} />
            <div className="main-content">
                <Routes>
                    <Route path="attendance" element={<MyAttendance />} />
                    <Route path="marks" element={<MyMarks />} />
                    <Route path="/" element={<Navigate to="attendance" replace />} />
                </Routes>
            </div>
        </div>
    );
};

export default StudentDashboard;
