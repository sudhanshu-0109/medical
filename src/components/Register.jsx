import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const DOCTOR_SPECIALIZATIONS = [
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology',
    'Pulmonology',
    'General Medicine',
    'Dentist',
    'Ophthalmology',
    'Gynaecology',
    'Gastroenterology',
    'Endocrinology',
    'Nephrology',
];

function Register({ onRegisterPatient, onRegisterDoctor }) {
    const [mode, setMode] = useState('patient');
    const [patientForm, setPatientForm] = useState({
        name: '',
        age: '',
        gender: 'M',
        email: '',
        password: '',
        confirmPassword: '',
        symptoms: ''
    });
    const [doctorForm, setDoctorForm] = useState({
        name: '',
        specialization: '',
        experience: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const handlePatientChange = (e) => {
        const { name, value } = e.target;
        setPatientForm(prev => ({ prev, ...prev, [name]: value }));
    };

    const handleDoctorChange = (e) => {
        const { name, value } = e.target;
        setDoctorForm(prev => ({ ...prev, [name]: value }));
    };

    const submitPatient = async (e) => {
        e.preventDefault();
        setError('');
        if (!patientForm.name || !patientForm.age || !patientForm.email || !patientForm.password) {
            setError('Please fill in all required fields');
            return;
        }
        if (patientForm.password !== patientForm.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (patientForm.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        setSubmitting(true);
        try {
            const newPatient = {
                name: patientForm.name,
                age: parseInt(patientForm.age, 10),
                gender: patientForm.gender,
                email: patientForm.email,
                password: patientForm.password,
                symptoms: patientForm.symptoms || 'Not specified'
            };
            await onRegisterPatient(newPatient);
            navigate('/patient-dashboard');
        } catch (e2) {
            setError(e2?.message || 'Failed to register patient');
        } finally {
            setSubmitting(false);
        }
    };

    const submitDoctor = async (e) => {
        e.preventDefault();
        setError('');
        if (!doctorForm.name || !doctorForm.specialization || !doctorForm.email || !doctorForm.password) {
            setError('Please fill in all required fields');
            return;
        }
        if (doctorForm.password !== doctorForm.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (doctorForm.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        setSubmitting(true);
        try {
            const payload = {
                name: doctorForm.name,
                specialization: doctorForm.specialization,
                experience: doctorForm.experience || '',
                email: doctorForm.email,
                password: doctorForm.password,
            };
            await onRegisterDoctor(payload);
            navigate('/doctor-dashboard');
        } catch (e2) {
            setError(e2?.message || 'Failed to register doctor');
        } finally {
            setSubmitting(false);
        }
    };

    const isPatient = mode === 'patient';

    return (
        <div className="auth-container">
            <div className="auth-card" style={{ maxWidth: '560px' }}>
                <div className="auth-header">
                    <h1 className="auth-title">Create Account</h1>
                    <p className="auth-subtitle">
                        {isPatient ? 'Join HealthCare+ as a patient' : 'Onboard as a doctor and manage your queue'}
                    </p>
                </div>

                <div className="role-toggle">
                    <button
                        type="button"
                        className={`role-toggle-btn ${isPatient ? 'active' : ''}`}
                        onClick={() => { setMode('patient'); setError(''); }}
                    >
                        👤 Patient
                    </button>
                    <button
                        type="button"
                        className={`role-toggle-btn ${!isPatient ? 'active' : ''}`}
                        onClick={() => { setMode('doctor'); setError(''); }}
                    >
                        👨‍⚕️ Doctor
                    </button>
                </div>

                {error && <div className="alert alert-error">⚠️ {error}</div>}

                {isPatient ? (
                    <form onSubmit={submitPatient}>
                        <div className="form-group">
                            <label htmlFor="name">Full Name *</label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                value={patientForm.name}
                                onChange={handlePatientChange}
                            />
                        </div>

                        <div className="form-group grid-2">
                            <div>
                                <label htmlFor="age">Age *</label>
                                <input
                                    id="age"
                                    type="number"
                                    name="age"
                                    placeholder="Enter your age"
                                    value={patientForm.age}
                                    onChange={handlePatientChange}
                                />
                            </div>
                            <div>
                                <label htmlFor="gender">Gender *</label>
                                <select
                                    id="gender"
                                    name="gender"
                                    value={patientForm.gender}
                                    onChange={handlePatientChange}
                                >
                                    <option value="M">Male</option>
                                    <option value="F">Female</option>
                                    <option value="O">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email Address *</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={patientForm.email}
                                onChange={handlePatientChange}
                            />
                        </div>

                        <div className="form-group grid-2">
                            <div>
                                <label htmlFor="password">Password *</label>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    placeholder="Password (min 6 chars)"
                                    value={patientForm.password}
                                    onChange={handlePatientChange}
                                />
                            </div>
                            <div>
                                <label htmlFor="confirmPassword">Confirm Password *</label>
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm password"
                                    value={patientForm.confirmPassword}
                                    onChange={handlePatientChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="symptoms">Primary Symptoms (Optional)</label>
                            <input
                                id="symptoms"
                                type="text"
                                name="symptoms"
                                placeholder="e.g., headache, fever, etc."
                                value={patientForm.symptoms}
                                onChange={handlePatientChange}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
                            {submitting ? 'Creating...' : 'Create Patient Account'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={submitDoctor}>
                        <div className="form-group">
                            <label htmlFor="doc-name">Full Name *</label>
                            <input
                                id="doc-name"
                                type="text"
                                name="name"
                                placeholder="Enter full name"
                                value={doctorForm.name}
                                onChange={handleDoctorChange}
                            />
                        </div>

                        <div className="form-group grid-2">
                            <div>
                                <label htmlFor="doc-specialization">Specialization *</label>
                                <select
                                    id="doc-specialization"
                                    name="specialization"
                                    value={doctorForm.specialization}
                                    onChange={handleDoctorChange}
                                >
                                    <option value="">Select specialization</option>
                                    {DOCTOR_SPECIALIZATIONS.map(s => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="doc-experience">Experience (e.g. 10 yrs)</label>
                                <input
                                    id="doc-experience"
                                    type="text"
                                    name="experience"
                                    placeholder="Years of experience"
                                    value={doctorForm.experience}
                                    onChange={handleDoctorChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="doc-email">Official Email *</label>
                            <input
                                id="doc-email"
                                type="email"
                                name="email"
                                placeholder="doctor@hospital.com"
                                value={doctorForm.email}
                                onChange={handleDoctorChange}
                            />
                        </div>

                        <div className="form-group grid-2">
                            <div>
                                <label htmlFor="doc-password">Password *</label>
                                <input
                                    id="doc-password"
                                    type="password"
                                    name="password"
                                    placeholder="Password (min 6 chars)"
                                    value={doctorForm.password}
                                    onChange={handleDoctorChange}
                                />
                            </div>
                            <div>
                                <label htmlFor="doc-confirmPassword">Confirm Password *</label>
                                <input
                                    id="doc-confirmPassword"
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm password"
                                    value={doctorForm.confirmPassword}
                                    onChange={handleDoctorChange}
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
                            {submitting ? 'Creating...' : 'Create Doctor Account'}
                        </button>
                    </form>
                )}

                <div className="auth-link">
                    Already have an account? <Link to="/login">Login here</Link>
                </div>
            </div>
        </div>
    );
}

export default Register;
