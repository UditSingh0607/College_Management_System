import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Plus, Trash } from 'lucide-react';

const CourseManagement = () => {
    const [courses, setCourses] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [name, setName] = useState('');

    useEffect(() => { fetchData(); }, []);
    const fetchData = async () => {
        const res = await api.get('/admin/courses');
        setCourses(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/courses', { name });
            setShowModal(false);
            setName('');
            fetchData();
        } catch (err) { alert(err.response?.data?.error || 'Operation failed'); }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await api.delete(`/admin/courses/${id}`);
            fetchData();
        }
    };

    return (
        <div>
            <div className="page-header">
                <h2>Manage Courses</h2>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={18} /> Add Course
                </button>
            </div>
            <div className="table-container">
                <table>
                    <thead><tr><th>Course Name</th><th>Subjects</th><th>Actions</th></tr></thead>
                    <tbody>
                        {courses.map(c => (
                            <tr key={c.id}>
                                <td>{c.name}</td>
                                <td>{c.subjects?.length || 0}</td>
                                <td><button className="btn btn-danger" onClick={() => handleDelete(c.id)}><Trash size={16} /></button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {showModal && (
                <div className="modal"><div className="modal-content">
                    <h3>Add Course</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group"><label>Course Name</label><input type="text" value={name} onChange={e => setName(e.target.value)} required /></div>
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                            <button type="submit" className="btn btn-primary">Save</button>
                            <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                        </div>
                    </form>
                </div></div>
            )}
        </div>
    );
};
export default CourseManagement;
