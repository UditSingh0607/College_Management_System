import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Plus, Trash } from 'lucide-react';

const TeacherManagement = () => {
    const [teachers, setTeachers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ username: '', password: '', name: '' });

    useEffect(() => { fetchData(); }, []);
    const fetchData = async () => {
        const res = await api.get('/admin/teachers');
        setTeachers(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/teachers', formData);
            setShowModal(false);
            setFormData({ username: '', password: '', name: '' });
            fetchData();
        } catch (err) { alert(err.response?.data?.error || 'Operation failed'); }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await api.delete(`/admin/teachers/${id}`);
            fetchData();
        }
    };

    return (
        <div>
            <div className="page-header">
                <h2>Manage Teachers</h2>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={18} /> Add Teacher
                </button>
            </div>
            <div className="table-container">
                <table>
                    <thead><tr><th>Name</th><th>Username</th><th>Actions</th></tr></thead>
                    <tbody>
                        {teachers.map(t => (
                            <tr key={t.id}>
                                <td>{t.name}</td>
                                <td>{t.user.username}</td>
                                <td><button className="btn btn-danger" onClick={() => handleDelete(t.id)}><Trash size={16} /></button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {showModal && (
                <div className="modal"><div className="modal-content">
                    <h3>Add Teacher</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group"><label>Username</label><input type="text" value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })} required /></div>
                        <div className="form-group"><label>Password</label><input type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required /></div>
                        <div className="form-group"><label>Name</label><input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required /></div>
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
export default TeacherManagement;
