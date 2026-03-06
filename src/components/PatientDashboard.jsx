import React, { useState } from 'react';
import QueryForm from './QueryForm';
import AppointmentForm from './AppointmentForm';
import AppointmentCard from './AppointmentCard';
import { sortAppointmentsByPriority, sortAppointmentsByQueue, formatDateTime } from '../utils';

function PatientDashboard({ user, doctors, appointments, queries, onSubmitQuery, onBookAppointment }) {
    const [activeTab, setActiveTab] = useState('overview');
    const [toast, setToast] = useState('');

    const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3500); };

    const myApts = appointments.filter(a => a.patientId === user.id);
    const myQueries = queries.filter(q => q.patientId === user.id);
    const pending = myApts.filter(a => a.status === 'pending').length;
    const accepted = myApts.filter(a => a.status === 'accepted').length;

    const handleQuerySubmit = async (data) => {
        try {
            await onSubmitQuery({ ...data, patientId: user.id });
            showToast('✅ Query submitted! Doctors will review soon.');
        } catch (e) {
            showToast(`❌ Failed to submit query: ${e?.message || 'Unknown error'}`);
        }
    };

    const handleAptSubmit = async (data) => {
        try {
            const apt = await onBookAppointment({ ...data, patientId: user.id, patientName: user.name });
            showToast(`✅ Appointment booked! Your queue number is #${apt?.queueNumber || '—'}`);
            setActiveTab('overview');
        } catch (e) {
            showToast(`❌ Failed to book appointment: ${e?.message || 'Unknown error'}`);
        }
    };

    const stats = [
        { label: 'Total', value: myApts.length, icon: '📅', color: '#6366f1' },
        { label: 'Pending', value: pending, icon: '⏳', color: '#f59e0b' },
        { label: 'Accepted', value: accepted, icon: '✅', color: '#10b981' },
        { label: 'Queries', value: myQueries.length, icon: '❓', color: '#0f6ba5' },
    ];

    return (
        <div className="container">
            {toast && <div className="toast-success">{toast}</div>}

            {/* Header */}
            <div className="dash-hero">
                <div className="dash-hero-left">
                    <div className="dash-avatar">{user.name.charAt(0)}</div>
                    <div>
                        <h1 className="dash-welcome">Welcome back, {user.name}!</h1>
                        <p className="dash-sub">
                            {user.symptoms ? `Primary concern: ${user.symptoms}` : 'Manage your health journey'}
                        </p>
                    </div>
                </div>
                <div className="dash-role-badge">👤 Patient</div>
            </div>

            {/* Stats row */}
            <div className="stats-row">
                {stats.map(s => (
                    <div key={s.label} className="stat-card" style={{ '--accent': s.color }}>
                        <div className="stat-icon">{s.icon}</div>
                        <div className="stat-number">{s.value}</div>
                        <div className="stat-label">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Navigation tabs */}
            <div className="tabs dash-tabs">
                {[
                    { key: 'overview', label: '🏠 Overview' },
                    { key: 'book', label: '➕ Book Appointment' },
                    { key: 'query', label: '❓ Submit Query' },
                    { key: 'queries', label: `📋 My Queries (${myQueries.length})` },
                ].map(t => (
                    <button key={t.key}
                        className={`tab-button ${activeTab === t.key ? 'active' : ''}`}
                        onClick={() => setActiveTab(t.key)}>
                        {t.label}
                    </button>
                ))}
            </div>

            {/* Overview tab */}
            {activeTab === 'overview' && (
                <div className="tab-content">
                    {/* Profile card */}
                    <div className="card profile-card">
                        <div className="card-header">
                            <h3 className="card-title">👤 Your Profile</h3>
                        </div>
                        <div className="profile-grid">
                            <div className="profile-field"><span className="pf-label">Name</span><span className="pf-value">{user.name}</span></div>
                            <div className="profile-field"><span className="pf-label">Email</span><span className="pf-value">{user.email}</span></div>
                            <div className="profile-field"><span className="pf-label">Age</span><span className="pf-value">{user.age} years</span></div>
                            <div className="profile-field"><span className="pf-label">Gender</span><span className="pf-value">{user.gender === 'M' ? 'Male' : user.gender === 'F' ? 'Female' : 'Other'}</span></div>
                            {user.symptoms && (
                                <div className="profile-field" style={{ gridColumn: '1/-1' }}>
                                    <span className="pf-label">Primary Symptoms</span>
                                    <span className="pf-value">{user.symptoms}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* My appointments */}
                    <div className="card" style={{ marginTop: '1.5rem' }}>
                        <div className="card-header">
                            <h3 className="card-title">📅 My Appointments</h3>
                            <button className="btn btn-primary btn-sm" onClick={() => setActiveTab('book')}>+ Book New</button>
                        </div>
                        {myApts.length > 0 ? (
                            <div className="apts-grid">
                                {sortAppointmentsByQueue(myApts).map(apt => (
                                    <AppointmentCard key={apt.id} appointment={apt} isDoctorView={false} />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <div className="empty-icon">📭</div>
                                <div className="empty-title">No Appointments Yet</div>
                                <p className="empty-description">Book your first appointment to get started.</p>
                                <button className="btn btn-primary" onClick={() => setActiveTab('book')}>Book Appointment</button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {activeTab === 'book' && (
                <div className="tab-content">
                    <AppointmentForm user={user} doctors={doctors} onSubmit={handleAptSubmit} />
                </div>
            )}

            {activeTab === 'query' && (
                <div className="tab-content">
                    <QueryForm user={user} doctors={doctors} onSubmit={handleQuerySubmit} />
                </div>
            )}

            {activeTab === 'queries' && (
                <div className="tab-content">
                    <div className="card">
                        <div className="card-header">
                            <h3 className="card-title">📋 Your Health Queries</h3>
                            <button className="btn btn-primary btn-sm" onClick={() => setActiveTab('query')}>+ New Query</button>
                        </div>
                        {myQueries.length > 0 ? (
                            <div className="query-list">
                                {[...myQueries].reverse().map((q, i) => (
                                    <div key={q.id} className="query-item">
                                        <div className="query-num">#{myQueries.length - i}</div>
                                        <div className="query-body">
                                            <div className="query-symptoms">{q.symptoms}</div>
                                            <div className="query-meta">
                                                <span>⏱ {q.duration}</span>
                                                <span>🗓 {formatDateTime(q.createdAt)}</span>
                                                {q.suggestedDepartment && <span>🏥 {q.suggestedDepartment}</span>}
                                            </div>
                                        </div>
                                        <div className="query-badges">
                                            <span className={`priority-badge priority-${q.urgency?.toLowerCase()}`}>{q.urgency}</span>
                                            <span className={`status-badge status-${q.status}`}>{q.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <div className="empty-icon">📭</div>
                                <div className="empty-title">No Queries Yet</div>
                                <p className="empty-description">Submit a health query and doctors will respond.</p>
                                <button className="btn btn-primary" onClick={() => setActiveTab('query')}>Submit Query</button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default PatientDashboard;
