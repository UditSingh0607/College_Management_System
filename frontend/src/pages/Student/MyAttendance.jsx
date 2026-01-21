import { useState, useEffect } from 'react';
import api from '../../services/api';

const MyAttendance = () => {
    const [stats, setStats] = useState([]);

    useEffect(() => {
        fetchAttendance();
    }, []);

    const fetchAttendance = async () => {
        const res = await api.get('/student/attendance');
        setStats(res.data);
    };

    return (
        <div>
            <div className="page-header">
                <h2>My Attendance</h2>
            </div>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Total Classes</th>
                            <th>Present</th>
                            <th>Percentage</th>
                            <th>Eligibility</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stats.map(s => (
                            <tr key={s.id}>
                                <td>{s.name}</td>
                                <td>{s.total}</td>
                                <td>{s.present}</td>
                                <td style={{ fontWeight: 'bold', color: parseFloat(s.percentage) < 75 ? '#dc2626' : '#16a34a' }}>
                                    {s.percentage}%
                                </td>
                                <td>
                                    <span style={{
                                        padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '600',
                                        background: parseFloat(s.percentage) < 75 ? '#fee2e2' : '#dcfce7',
                                        color: parseFloat(s.percentage) < 75 ? '#991b1b' : '#166534'
                                    }}>
                                        {s.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyAttendance;
