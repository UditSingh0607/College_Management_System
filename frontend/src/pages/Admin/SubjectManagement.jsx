import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Plus, Trash, Edit } from 'lucide-react';

const SubjectManagement = () => {
    const [subjects, setSubjects] = useState([]);
    const [courses, setCourses] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ name: '', courseId: '', teacherId: '' });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => { fetchData(); }, []);
    const fetchData = async () => {
        const [subRes, couRes, teaRes] = await Promise.all([
            api.get('/admin/subjects'),
            api.get('/admin/courses'),
            api.get('/admin/teachers')
        ]);
        setSubjects(subRes.data);
        setCourses(couRes.data);
        setTeachers(teaRes.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) await api.put(`/admin/subjects/${editingId}`, formData);
            else await api.post('/admin/subjects', formData);
            setShowModal(false);
            setFormData({ name: '', courseId: '', teacherId: '' });
            setEditingId(null);
            fetchData();
        } catch (err) { alert(err.response?.data?.error || 'Operation failed'); }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await api.delete(`/admin/subjects/${id}`);
            fetchData();
        }
    };

    return (
        <div>
            <div className="page-header">
                <h2>Manage Subjects</h2>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={18} /> Add Subject
                </button>
            </div>
            <div className="table-container">
                <table>
                    <thead><tr><th>Subject</th><th>Course</th><th>Teacher</th><th>Actions</th></tr></thead>
                    <tbody>
                        {subjects.map(s => (
                            <tr key={s.id}>
                                <td>{s.name}</td>
                                <td>{s.course?.name}</td>
                                <td>{s.teacher?.name || 'Unassigned'}</td>
                                <td>
                                    <button className="btn btn-outline" onClick={() => {
                                        setEditingId(s.id);
                                        setFormData({ name: s.name, courseId: s.courseId, teacherId: s.teacherId || '' });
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
                <div className="modal"><div className="modal-content">
                    <h3>{editingId ? 'Edit Subject' : 'Add Subject'}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group"><label>Name</label><input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required /></div>
                        <div className="form-group"><label>Course</label>
                            <select value={formData.courseId} onChange={e => setFormData({ ...formData, courseId: e.target.value })} required>
                                <option value="">Select Course</option>
                                {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div className="form-group"><label>Teacher</label>
                            <select value={formData.teacherId} onChange={e => setFormData({ ...formData, teacherId: e.target.value })}>
                                <option value="">Select Teacher</option>
                                {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                            </select>
                        </div>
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
export default SubjectManagement;
