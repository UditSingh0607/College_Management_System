import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Users, BookOpen, GraduationCap, Calendar, FileText } from 'lucide-react';

const Sidebar = ({ role, links }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                CMS {role}
            </div>
            <nav className="sidebar-nav">
                {links.map(link => (
                    <NavLink key={link.path} to={link.path} className={({ isActive }) => isActive ? 'active' : ''}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {link.icon} {link.label}
                        </span>
                    </NavLink>
                ))}
            </nav>
            <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <button
                    onClick={handleLogout}
                    style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        background: 'none', border: 'none', color: '#cbd5e1',
                        cursor: 'pointer', width: '100%', padding: '0.75rem'
                    }}
                >
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
