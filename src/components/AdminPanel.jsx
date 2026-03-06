import React, { useState } from 'react';
import { sortAppointmentsByPriority, sortAppointmentsByQueue, formatDate, formatDateTime } from '../utils';

function AdminPanel({ patients, doctors, appointments, queries }) {
    const [activeTab, setActiveTab] = useState('overview');
    const [search, setSearch] = useState('');

    const emergencyApts = appointments.filter(a => a.priority === 'Emergency');
    const emergencyQrs = queries.filter(q => q.urgency === 'Emergency');
    const pendingApts = appointments.filter(a => a.status === 'pending');
    const acceptedApts = appointments.filter(a => a.status === 'accepted');

    const filterRows = (rows, keys) =>
        rows.filter(r => keys.some(k => String(r[k] || '').toLowerCase().includes(search.toLowerCase())));

    const stats = [
        { label: 'Patients', value: patients.length, icon: '👥', color: '#6366f1' },
        { label: 'Doctors', value: doctors.length, icon: '👨‍⚕️', color: '#10b981' },
        { label: 'Appointments', value: appointments.length, icon: '📅', color: '#0f6ba5' },
        { label: 'Emergency', value: emergencyApts.length, icon: '🔴', color: '#ef4444' },
        { label: 'Queries', value: queries.length, icon: '❓', color: '#f59e0b' },
        { label: 'Pending', value: pendingApts.length, icon: '⏳', color: '#8b5cf6' },
    ];

    const tabs = [
        { key: 'overview', label: '📊 Overview' },
        { key: 'patients', label: `👥 Patients (${patients.length})` },
        { key: 'doctors', label: `👨‍⚕️ Doctors (${doctors.length})` },
        { key: 'appointments', label: `📅 Appointments (${appointments.length})` },
        { key: 'queries', label: `❓ Queries (${queries.length})` },
        { key: 'emergency', label: `🔴 Emergency (${emergencyApts.length + emergencyQrs.length})` },
    ];

    return (
        <div className="container">
            <div className="dash-hero admin-hero">
                <div className="dash-hero-left">
                    <div className="dash-avatar admin-avatar">A</div>
                    <div>
                        <h1 className="dash-welcome">Admin Control Panel</h1>
                        <p className="dash-sub">Hospital Management &amp; Analytics</p>
                    </div>
                </div>
                <div className="dash-role-badge admin-badge">🔐 Administrator</div>
            </div>

            <div className="stats-row stats-row-6">
                {stats.map(s => (
                    <div key={s.label} className="stat-card" style={{ '--accent': s.color }}>
                        <div className="stat-icon">{s.icon}</div>
                        <div className="stat-number">{s.value}</div>
                        <div className="stat-label">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Search bar */}
            <div className="admin-search-bar">
                <span>🔍</span>
                <input
                    type="text"
                    placeholder="Search across all records..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                {search && <button onClick={() => setSearch('')}>×</button>}
            </div>

            <div className="tabs dash-tabs admin-tabs">
                {tabs.map(t => (
                    <button key={t.key} className={`tab-button ${activeTab === t.key ? 'active' : ''}`} onClick={() => setActiveTab(t.key)}>
                        {t.label}
                    </button>
                ))}
            </div>

            {/* OVERVIEW */}
            {activeTab === 'overview' && (
                <div className="tab-content">
                    <div className="card">
                        <div className="card-header"><h3 className="card-title">📊 Quick Overview</h3></div>
                        <div className="overview-grid">
                            <div className="overview-box" style={{ borderColor: '#ef4444' }}>
                                <div className="ov-title">🔴 Emergency Cases</div>
                                <div className="ov-count" style={{ color: '#ef4444' }}>{emergencyApts.length + emergencyQrs.length}</div>
                                <div className="ov-sub">{emergencyApts.length} appointments · {emergencyQrs.length} queries</div>
                            </div>
                            <div className="overview-box" style={{ borderColor: '#f59e0b' }}>
                                <div className="ov-title">⏳ Pending Appointments</div>
                                <div className="ov-count" style={{ color: '#f59e0b' }}>{pendingApts.length}</div>
                                <div className="ov-sub">Awaiting doctor confirmation</div>
                            </div>
                            <div className="overview-box" style={{ borderColor: '#10b981' }}>
                                <div className="ov-title">✅ Accepted Appointments</div>
                                <div className="ov-count" style={{ color: '#10b981' }}>{acceptedApts.length}</div>
                                <div className="ov-sub">Confirmed consultations</div>
                            </div>
                            <div className="overview-box" style={{ borderColor: '#6366f1' }}>
                                <div className="ov-title">🔢 Active Queues</div>
                                <div className="ov-count" style={{ color: '#6366f1' }}>
                                    {new Set(pendingApts.map(a => a.doctorId)).size}
                                </div>
                                <div className="ov-sub">Doctors with pending queue</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* PATIENTS */}
            {activeTab === 'patients' && (
                <div className="tab-content">
                    <div className="card">
                        <div className="card-header"><h3 className="card-title">👥 All Patients ({patients.length})</h3></div>
                        <div className="table-container">
                            <table className="table">
                                <thead><tr><th>#</th><th>Name</th><th>Age</th><th>Gender</th><th>Email</th><th>Primary Symptoms</th></tr></thead>
                                <tbody>
                                    {filterRows(patients, ['name', 'email', 'symptoms']).map((p, i) => (
                                        <tr key={p.id}>
                                            <td style={{ color: '#6b7280' }}>{i + 1}</td>
                                            <td style={{ fontWeight: 600 }}>{p.name}</td>
                                            <td>{p.age}</td>
                                            <td>{p.gender === 'M' ? 'Male' : p.gender === 'F' ? 'Female' : 'Other'}</td>
                                            <td>{p.email}</td>
                                            <td style={{ textTransform: 'capitalize' }}>{p.symptoms}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* DOCTORS */}
            {activeTab === 'doctors' && (
                <div className="tab-content">
                    <div className="card">
                        <div className="card-header"><h3 className="card-title">👨‍⚕️ All Doctors ({doctors.length})</h3></div>
                        <div className="table-container">
                            <table className="table">
                                <thead><tr><th>#</th><th>Name</th><th>Specialization</th><th>Email</th><th>Experience</th><th>Appointments</th></tr></thead>
                                <tbody>
                                    {filterRows(doctors, ['name', 'specialization', 'email']).map((d, i) => {
                                        const dApts = appointments.filter(a => a.doctorId === d.id);
                                        return (
                                            <tr key={d.id}>
                                                <td style={{ color: '#6b7280' }}>{i + 1}</td>
                                                <td style={{ fontWeight: 600 }}>{d.name}</td>
                                                <td><span className="spec-badge">{d.specialization}</span></td>
                                                <td>{d.email}</td>
                                                <td>{d.experience || '—'}</td>
                                                <td><span className="count-badge">{dApts.length}</span></td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* APPOINTMENTS */}
            {activeTab === 'appointments' && (
                <div className="tab-content">
                    <div className="card">
                        <div className="card-header"><h3 className="card-title">📅 All Appointments ({appointments.length})</h3></div>
                        <div className="table-container">
                            <table className="table">
                                <thead><tr><th>Queue</th><th>#</th><th>Patient</th><th>Doctor</th><th>Date</th><th>Time</th><th>Dept</th><th>Priority</th><th>Status</th></tr></thead>
                                <tbody>
                                    {filterRows(sortAppointmentsByQueue(appointments), ['patientName', 'doctorName', 'department', 'symptoms']).map((a, i) => (
                                        <tr key={a.id}>
                                            <td><span className="queue-table-badge">#{a.queueNumber || '—'}</span></td>
                                            <td style={{ color: '#6b7280' }}>{i + 1}</td>
                                            <td style={{ fontWeight: 600 }}>{a.patientName}</td>
                                            <td>{a.doctorName}</td>
                                            <td>{formatDate(a.date)}</td>
                                            <td>{a.time}</td>
                                            <td>{a.department}</td>
                                            <td><span className={`priority-badge priority-${a.priority?.toLowerCase()}`}>{a.priority}</span></td>
                                            <td><span className={`status-badge status-${a.status}`}>{a.status?.charAt(0).toUpperCase() + a.status?.slice(1)}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* QUERIES */}
            {activeTab === 'queries' && (
                <div className="tab-content">
                    <div className="card">
                        <div className="card-header"><h3 className="card-title">❓ All Queries ({queries.length})</h3></div>
                        <div className="table-container">
                            <table className="table">
                                <thead><tr><th>#</th><th>Patient</th><th>Symptoms</th><th>Duration</th><th>Dept</th><th>Urgency</th><th>Submitted</th><th>Status</th></tr></thead>
                                <tbody>
                                    {filterRows(queries, ['patientName', 'symptoms', 'suggestedDepartment']).map((q, i) => (
                                        <tr key={q.id}>
                                            <td style={{ color: '#6b7280' }}>{i + 1}</td>
                                            <td style={{ fontWeight: 600 }}>{q.patientName}</td>
                                            <td style={{ textTransform: 'capitalize', maxWidth: '160px' }}>{q.symptoms}</td>
                                            <td>{q.duration}</td>
                                            <td>{q.suggestedDepartment || '—'}</td>
                                            <td><span className={`priority-badge priority-${q.urgency?.toLowerCase()}`}>{q.urgency}</span></td>
                                            <td style={{ fontSize: '0.82rem' }}>{formatDateTime(q.createdAt)}</td>
                                            <td><span className={`status-badge status-${q.status}`}>{q.status?.charAt(0).toUpperCase() + q.status?.slice(1)}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* EMERGENCY */}
            {activeTab === 'emergency' && (
                <div className="tab-content" style={{ display: 'grid', gap: '1.5rem' }}>
                    <div className="card">
                        <div className="card-header"><h3 className="card-title">🔴 Emergency Appointments</h3></div>
                        {emergencyApts.length > 0 ? (
                            <div className="table-container">
                                <table className="table">
                                    <thead><tr><th>Queue</th><th>Patient</th><th>Doctor</th><th>Date</th><th>Time</th><th>Symptoms</th><th>Status</th></tr></thead>
                                    <tbody>
                                        {emergencyApts.map(a => (
                                            <tr key={a.id} style={{ background: 'rgba(239,68,68,0.03)' }}>
                                                <td><span className="queue-table-badge">#{a.queueNumber}</span></td>
                                                <td style={{ fontWeight: 700, color: '#991b1b' }}>{a.patientName}</td>
                                                <td>{a.doctorName}</td>
                                                <td>{formatDate(a.date)}</td>
                                                <td>{a.time}</td>
                                                <td style={{ textTransform: 'capitalize' }}>{a.symptoms}</td>
                                                <td><span className="status-badge" style={{ background: 'rgba(239,68,68,0.15)', color: '#991b1b' }}>{a.status}</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : <div className="empty-state"><div className="empty-icon">✅</div><div className="empty-title">No emergency appointments</div></div>}
                    </div>

                    <div className="card">
                        <div className="card-header"><h3 className="card-title">🔴 Emergency Queries</h3></div>
                        {emergencyQrs.length > 0 ? (
                            <div className="table-container">
                                <table className="table">
                                    <thead><tr><th>#</th><th>Patient</th><th>Symptoms</th><th>Dept</th><th>Status</th></tr></thead>
                                    <tbody>
                                        {emergencyQrs.map((q, i) => (
                                            <tr key={q.id} style={{ background: 'rgba(239,68,68,0.03)' }}>
                                                <td style={{ color: '#6b7280' }}>{i + 1}</td>
                                                <td style={{ fontWeight: 700, color: '#991b1b' }}>{q.patientName}</td>
                                                <td style={{ textTransform: 'capitalize' }}>{q.symptoms}</td>
                                                <td>{q.suggestedDepartment}</td>
                                                <td><span className="status-badge" style={{ background: 'rgba(239,68,68,0.15)', color: '#991b1b' }}>{q.status}</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : <div className="empty-state"><div className="empty-icon">✅</div><div className="empty-title">No emergency queries</div></div>}
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminPanel;
