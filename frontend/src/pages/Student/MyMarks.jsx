import { useState, useEffect } from 'react';
import api from '../../services/api';

const MyMarks = () => {
    const [marks, setMarks] = useState([]);

    useEffect(() => {
        fetchMarks();
    }, []);

    const fetchMarks = async () => {
        const res = await api.get('/student/marks');
        setMarks(res.data);
    };

    return (
        <div>
            <div className="page-header">
                <h2>My Marks</h2>
            </div>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Marks</th>
                        </tr>
                    </thead>
                    <tbody>
                        {marks.map(m => (
                            <tr key={m.id}>
                                <td>{m.subject.name}</td>
                                <td style={{ fontWeight: 'bold' }}>{m.marks}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyMarks;
