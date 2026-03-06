import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ user, onLogout, appointments = [], theme = 'light', onToggleTheme }) {
    const navigate = useNavigate();
    const pendingCount = user?.role === 'doctor'
        ? appointments.filter(a => a.doctorId === user.id && a.status === 'pending').length
        : user?.role === 'patient'
            ? appointments.filter(a => a.patientId === user.id && a.status === 'pending').length
            : 0;

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    const getDashLink = () => {
        if (user?.role === 'patient') return '/patient-dashboard';
        if (user?.role === 'doctor') return '/doctor-dashboard';
        if (user?.role === 'admin') return '/admin-panel';
        return '/';
    };

    return (
        <nav className="navbar">
            <div className="navbar-content">
                <Link to="/" className="navbar-brand">
                    <div className="brand-icon">⚕️</div>
                    <span>HealthCare<span className="brand-plus">+</span></span>
                </Link>

                <ul className="navbar-nav">
                    {!user ? (
                        <>
                            <li><Link to="/login" className="nav-link">Login</Link></li>
                            <li><Link to="/register" className="nav-link nav-link-outline">Register</Link></li>
                        </>
                    ) : (
                        <>
                            <li>
                                <Link to={getDashLink()} className="nav-link">
                                    {user.role === 'patient' ? '📊 Dashboard' : user.role === 'doctor' ? '🩺 My Patients' : '🔐 Admin'}
                                </Link>
                            </li>
                            <li className="nav-user-section">
                                <div className="nav-user-info">
                                    <div className="nav-avatar">{user.name?.charAt(0)}</div>
                                    <div className="nav-user-text">
                                        <span className="nav-user-name">{user.name}</span>
                                        <span className="nav-user-role">{user.role?.charAt(0).toUpperCase() + user.role?.slice(1)}</span>
                                    </div>
                                    {pendingCount > 0 && (
                                        <span className="nav-badge">{pendingCount}</span>
                                    )}
                                </div>
                                <button onClick={handleLogout} className="logout-btn">
                                    ↩ Logout
                                </button>
                            </li>
                        </>
                    )}
                    <li>
                        <button
                            type="button"
                            className="theme-toggle-btn"
                            onClick={onToggleTheme}
                            aria-label="Toggle light/dark theme"
                        >
                            <span className="theme-toggle-thumb">
                                {theme === 'dark' ? '🌙' : '☀️'}
                            </span>
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
