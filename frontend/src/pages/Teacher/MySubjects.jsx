import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const MySubjects = () => {
    const [subjects, setSubjects] = useState([]);

    useEffect(() => {
        fetchSubjects();
    }, []);

    const fetchSubjects = async () => {
        const res = await api.get('/teacher/subjects');
        setSubjects(res.data);
    };

    return (
        <div>
            <div className="page-header">
                <h2>My Assigned Subjects</h2>
            </div>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Subject Name</th>
                            <th>Course</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {subjects.map(s => (
                            <tr key={s.id}>
                                <td>{s.name}</td>
                                <td>{s.course.name}</td>
                                <td>
                                    <Link to={`/teacher/subjects/${s.id}`} className="btn btn-primary">Manage</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MySubjects;
