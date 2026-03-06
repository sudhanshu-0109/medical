import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const DEMO = [
    { role: 'patient', icon: '👤', label: 'Patient', email: 'rahul@patient.com', pwd: 'patient123' },
    { role: 'doctor', icon: '👨‍⚕️', label: 'Doctor', email: 'rajesh@hospital.com', pwd: 'doctor123' },
    { role: 'admin', icon: '🔐', label: 'Admin', email: 'admin@hospital.com', pwd: 'admin123' },
];

function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('patient');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const fillDemo = (d) => {
        setRole(d.role); setEmail(d.email); setPassword(d.pwd); setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!email || !password) { setError('Please fill in all fields'); return; }
        setLoading(true);
        await new Promise(r => setTimeout(r, 400));
        const success = onLogin(email, password, role);
        setLoading(false);
        if (success) {
            if (role === 'patient') navigate('/patient-dashboard');
            else if (role === 'doctor') navigate('/doctor-dashboard');
            else navigate('/admin-panel');
        } else {
            setError('Invalid credentials. Please check and try again.');
        }
    };

    return (
        <div className="login-split">
            {/* Left hero panel */}
            <div className="login-hero">
                <div className="login-hero-content">
                    <div className="login-hero-icon">⚕️</div>
                    <h2 className="login-hero-title">HealthCare+</h2>
                    <p className="login-hero-sub">India's most trusted patient management portal</p>
                    <div className="login-features">
                        <div className="lf-item">📅 Smart Appointment Booking</div>
                        <div className="lf-item">🩺 Expert Doctor Network</div>
                        <div className="lf-item">🔢 Real-time Queue System</div>
                        <div className="lf-item">💊 Symptom-based Department Routing</div>
                        <div className="lf-item">📋 Health Query Management</div>
                    </div>
                </div>
            </div>

            {/* Right form */}
            <div className="login-form-panel">
                <div className="login-form-wrap">
                    <div className="auth-header">
                        <h1 className="auth-title">Welcome Back!</h1>
                        <p className="auth-subtitle">Login to access your HealthCare+ dashboard</p>
                    </div>

                    {/* Role tabs */}
                    <div className="role-selector">
                        {DEMO.map(d => (
                            <div
                                key={d.role}
                                className={`role-option ${role === d.role ? 'selected' : ''}`}
                                onClick={() => setRole(d.role)}
                            >
                                {d.icon} {d.label}
                            </div>
                        ))}
                    </div>

                    {error && <div className="alert alert-error">⚠️ {error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="login-email">Email Address</label>
                            <input id="login-email" type="email" placeholder="Enter your email"
                                value={email} onChange={e => setEmail(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="login-pwd">Password</label>
                            <input id="login-pwd" type="password" placeholder="Enter your password"
                                value={password} onChange={e => setPassword(e.target.value)} />
                        </div>
                        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                            {loading ? '⏳ Signing in...' : '→ Sign In'}
                        </button>
                    </form>

                    <div className="auth-link" style={{ marginTop: '1rem' }}>
                        New patient? <Link to="/register">Create an account</Link>
                    </div>

                    {/* Demo login shortcuts */}
                    <div className="demo-section">
                        <div className="demo-title">🎯 Quick Demo Login</div>
                        <div className="demo-cards">
                            {DEMO.map(d => (
                                <button key={d.role} className="demo-card" onClick={() => fillDemo(d)}>
                                    <span className="demo-icon">{d.icon}</span>
                                    <span className="demo-label">{d.label}</span>
                                    <span className="demo-cred">{d.email}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
