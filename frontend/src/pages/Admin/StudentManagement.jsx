import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Plus, Edit, Trash } from 'lucide-react';

const StudentManagement = () => {
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ username: '', password: '', name: '', courseId: '' });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const [studentsRes, coursesRes] = await Promise.all([
            api.get('/admin/students'),
            api.get('/admin/courses')
        ]);
        setStudents(studentsRes.data);
        setCourses(coursesRes.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/admin/students/${editingId}`, formData);
            } else {
                await api.post('/admin/students', formData);
            }
            setShowModal(false);
            setFormData({ username: '', password: '', name: '', courseId: '' });
            setEditingId(null);
            fetchData();
        } catch (err) {
            alert(err.response?.data?.error || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            await api.delete(`/admin/students/${id}`);
            fetchData();
        }
    };

    return (
        <div>
            <div className="page-header">
                <h2>Manage Students</h2>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={18} /> Add Student
                </button>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Username</th>
                            <th>Course</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(s => (
                            <tr key={s.id}>
                                <td>{s.name}</td>
                                <td>{s.user.username}</td>
                                <td>{s.course?.name || 'N/A'}</td>
                                <td>
                                    <button className="btn btn-outline" onClick={() => {
                                        setEditingId(s.id);
                                        setFormData({ name: s.name, courseId: s.courseId || '' });
                                        setShowModal(true);
                                    }}><Edit size={16} /></button>
                                    <button className="btn btn-danger" onClick={() => handleDelete(s.id)}><Trash size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="modal">
                    <div className="modal-content">
                        <h3>{editingId ? 'Edit Student' : 'Add Student'}</h3>
                        <form onSubmit={handleSubmit}>
                            {!editingId && (
                                <>
                                    <div className="form-group">
                                        <label>Username</label>
                                        <input type="text" value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })} required />
                                    </div>
                                    <div className="form-group">
                                        <label>Password</label>
                                        <input type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required />
                                    </div>
                                </>
                            )}
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Course</label>
                                <select value={formData.courseId} onChange={e => setFormData({ ...formData, courseId: e.target.value })}>
                                    <option value="">Select Course</option>
                                    {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button type="submit" className="btn btn-primary">Save</button>
                                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentManagement;
