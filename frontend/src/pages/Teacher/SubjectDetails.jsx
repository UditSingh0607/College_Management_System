import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';

const SubjectDetails = () => {
    const { subjectId } = useParams();
    const [students, setStudents] = useState([]);
    const [activeTab, setActiveTab] = useState('attendance');

    useEffect(() => {
        fetchStudents();
    }, [subjectId]);

    const fetchStudents = async () => {
        const res = await api.get(`/teacher/subjects/${subjectId}/students`);
        setStudents(res.data);
    };

    const handleAttendance = async (studentId, present) => {
        try {
            await api.post('/teacher/attendance', { subjectId, studentId, present });
            fetchStudents();
        } catch (err) { alert('Failed to mark attendance'); }
    };

    const handleMarks = async (studentId, marks) => {
        try {
            await api.post('/teacher/marks', { subjectId, studentId, marks });
            fetchStudents();
        } catch (err) { alert('Failed to enter marks'); }
    };

    return (
        <div>
            <div className="page-header">
                <h2>Subject Management</h2>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid #e2e8f0' }}>
                <button
                    className={`btn ${activeTab === 'attendance' ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => setActiveTab('attendance')}
                    style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}
                >Attendance</button>
                <button
                    className={`btn ${activeTab === 'marks' ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => setActiveTab('marks')}
                    style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}
                >Marks</button>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Student Name</th>
                            <th>Username</th>
                            <th>Current {activeTab === 'attendance' ? 'Attendance %' : 'Marks'}</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(s => {
                            const attendance = s.attendance || [];
                            const total = attendance.length;
                            const present = attendance.filter(a => a.present).length;
                            const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : '0.00';
                            const currentMarks = s.marks?.[0]?.marks || 'N/A';

                            return (
                                <tr key={s.id}>
                                    <td>{s.name}</td>
                                    <td>{s.user.username}</td>
                                    <td>{activeTab === 'attendance' ? `${percentage}%` : currentMarks}</td>
                                    <td>
                                        {activeTab === 'attendance' ? (
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button className="btn btn-outline" onClick={() => handleAttendance(s.id, true)}>Present</button>
                                                <button className="btn btn-danger" onClick={() => handleAttendance(s.id, false)}>Absent</button>
                                            </div>
                                        ) : (
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <input
                                                    type="number"
                                                    placeholder="Marks"
                                                    style={{ width: '80px', padding: '0.5rem' }}
                                                    onBlur={(e) => handleMarks(s.id, e.target.value)}
                                                />
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SubjectDetails;
