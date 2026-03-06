import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const success = onLogin(email, password, role);
    if (success) {
      if (role === 'patient') {
        navigate('/patient-dashboard');
      } else if (role === 'doctor') {
        navigate('/doctor-dashboard');
      } else if (role === 'admin') {
        navigate('/admin-panel');
      }
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Login to your HealthCare+ account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Role</label>
            <div className="role-selector">
              <div
                className={`role-option ${role === 'patient' ? 'selected' : ''}`}
                onClick={() => setRole('patient')}
              >
                👤 Patient
              </div>
              <div
                className={`role-option ${role === 'doctor' ? 'selected' : ''}`}
                onClick={() => setRole('doctor')}
              >
                👨‍⚕️ Doctor
              </div>
              <div
                className={`role-option ${role === 'admin' ? 'selected' : ''}`}
                onClick={() => setRole('admin')}
              >
                🔐 Admin
              </div>
            </div>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Sign In
          </button>
        </form>

        <div className="auth-link">
          Don't have an account? <Link to="/register">Create one here</Link>
        </div>

        <div className="alert alert-info" style={{ marginTop: '1.5rem' }}>
          <div>
            <strong>Demo Credentials:</strong>
            <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
              👤 Patient: rahul@patient.com / patient123<br/>
              👨‍⚕️ Doctor: rajesh@hospital.com / doctor123<br/>
              🔐 Admin: admin@hospital.com / admin123
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
