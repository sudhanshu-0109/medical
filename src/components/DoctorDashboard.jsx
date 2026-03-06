import React, { useState } from 'react';
import AppointmentCard from './AppointmentCard';
import { sortAppointmentsByPriority, sortAppointmentsByQueue, formatDate } from '../utils';

function DoctorDashboard({ user, appointments, onUpdateAppointment }) {
    const [activeTab, setActiveTab] = useState('queue');
    const [toast, setToast] = useState('');

    const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

    const myApts = appointments.filter(a => a.doctorId === user.id);
    const queueApts = sortAppointmentsByQueue(myApts.filter(a => a.status === 'pending'));
    const emergency = myApts.filter(a => a.priority === 'Emergency');
    const urgent = myApts.filter(a => a.priority === 'Urgent');
    const normal = myApts.filter(a => a.priority === 'Normal');
    const accepted = myApts.filter(a => a.status === 'accepted');

    const handleAccept = async (id) => {
        try {
            await onUpdateAppointment(id, { status: 'accepted' });
            showToast('✅ Appointment accepted!');
        } catch (e) {
            showToast(`❌ Update failed: ${e?.message || 'Unknown error'}`);
        }
    };
    const handleReject = async (id) => {
        const reason = prompt('Reason for rejection:');
        if (!reason) return;
        try {
            await onUpdateAppointment(id, { status: 'rejected', rejectionReason: reason });
            showToast('❌ Appointment rejected.');
        } catch (e) {
            showToast(`❌ Update failed: ${e?.message || 'Unknown error'}`);
        }
    };
    const handleReschedule = async (id) => {
        const newDate = prompt('New date (YYYY-MM-DD):');
        const newTime = prompt('New time slot (e.g. 10:00 AM):');
        if (!newDate || !newTime) return;
        try {
            await onUpdateAppointment(id, { date: newDate, time: newTime, status: 'rescheduled' });
            showToast('📅 Rescheduled!');
        } catch (e) {
            showToast(`❌ Update failed: ${e?.message || 'Unknown error'}`);
        }
    };

    const stats = [
        { label: 'Queue', value: queueApts.length, icon: '🔔', color: '#6366f1' },
        { label: 'Emergency', value: emergency.length, icon: '🔴', color: '#ef4444' },
        { label: 'Urgent', value: urgent.length, icon: '🟡', color: '#f59e0b' },
        { label: 'Accepted', value: accepted.length, icon: '✅', color: '#10b981' },
    ];

    const AptSection = ({ list, emptyMsg }) => (
        list.length > 0
            ? <div className="apts-grid">{list.map(apt => (
                <AppointmentCard key={apt.id} appointment={apt} isDoctorView={true}
                    onAccept={handleAccept} onReject={handleReject} onReschedule={handleReschedule} />
            ))}</div>
            : <div className="empty-state"><div className="empty-icon">✅</div><div className="empty-title">{emptyMsg}</div></div>
    );

    return (
        <div className="container">
            {toast && <div className="toast-success">{toast}</div>}

            <div className="dash-hero">
                <div className="dash-hero-left">
                    <div className="dash-avatar doc-avatar">{user.name.charAt(4) || 'D'}</div>
                    <div>
                        <h1 className="dash-welcome">{user.name}</h1>
                        <p className="dash-sub">{user.specialization} · {user.experience || 'Senior Specialist'}</p>
                    </div>
                </div>
                <div className="dash-role-badge doc-badge">👨‍⚕️ Doctor</div>
            </div>

            <div className="stats-row">
                {stats.map(s => (
                    <div key={s.label} className="stat-card" style={{ '--accent': s.color }}>
                        <div className="stat-icon">{s.icon}</div>
                        <div className="stat-number">{s.value}</div>
                        <div className="stat-label">{s.label}</div>
                    </div>
                ))}
            </div>

            <div className="tabs dash-tabs">
                {[
                    { key: 'queue', label: `🔔 Queue (${queueApts.length})` },
                    { key: 'emergency', label: `🔴 Emergency (${emergency.length})` },
                    { key: 'urgent', label: `🟡 Urgent (${urgent.length})` },
                    { key: 'normal', label: `🟢 Normal (${normal.length})` },
                    { key: 'all', label: '📋 All' },
                ].map(t => (
                    <button key={t.key} className={`tab-button ${activeTab === t.key ? 'active' : ''}`} onClick={() => setActiveTab(t.key)}>
                        {t.label}
                    </button>
                ))}
            </div>

            {activeTab === 'queue' && (
                <div className="tab-content">
                    <div className="card">
                        <div className="card-header">
                            <h3 className="card-title">🔔 Today's Queue</h3>
                            <p className="card-subtitle">Pending appointments sorted by queue number</p>
                        </div>
                        {queueApts.length > 0 ? (
                            <div className="queue-table-wrap">
                                <table className="table">
                                    <thead>
                                        <tr><th>#</th><th>Queue No</th><th>Patient</th><th>Date</th><th>Time</th><th>Symptoms</th><th>Priority</th><th>Actions</th></tr>
                                    </thead>
                                    <tbody>
                                        {queueApts.map((apt, i) => (
                                            <tr key={apt.id}>
                                                <td style={{ color: '#6b7280', fontWeight: 600 }}>{i + 1}</td>
                                                <td><span className="queue-table-badge">#{apt.queueNumber}</span></td>
                                                <td style={{ fontWeight: 600 }}>{apt.patientName}</td>
                                                <td>{formatDate(apt.date)}</td>
                                                <td>{apt.time}</td>
                                                <td style={{ textTransform: 'capitalize', maxWidth: '160px' }}>{apt.symptoms}</td>
                                                <td><span className={`priority-badge priority-${apt.priority?.toLowerCase()}`}>{apt.priority}</span></td>
                                                <td>
                                                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                                        <button className="action-btn accept-btn sm" onClick={() => handleAccept(apt.id)}>✓</button>
                                                        <button className="action-btn reschedule-btn sm" onClick={() => handleReschedule(apt.id)}>📅</button>
                                                        <button className="action-btn reject-btn sm" onClick={() => handleReject(apt.id)}>✕</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="empty-state">
                                <div className="empty-icon">🎉</div>
                                <div className="empty-title">Queue is Clear!</div>
                                <p className="empty-description">No pending appointments right now.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {activeTab === 'emergency' && (
                <div className="tab-content">
                    <div className="card"><div className="card-header"><h3 className="card-title">🔴 Emergency Cases</h3></div>
                        <AptSection list={sortAppointmentsByPriority(emergency)} emptyMsg="No emergency cases" />
                    </div>
                </div>
            )}
            {activeTab === 'urgent' && (
                <div className="tab-content">
                    <div className="card"><div className="card-header"><h3 className="card-title">🟡 Urgent Cases</h3></div>
                        <AptSection list={sortAppointmentsByQueue(urgent)} emptyMsg="No urgent cases" />
                    </div>
                </div>
            )}
            {activeTab === 'normal' && (
                <div className="tab-content">
                    <div className="card"><div className="card-header"><h3 className="card-title">🟢 Normal Cases</h3></div>
                        <AptSection list={sortAppointmentsByQueue(normal)} emptyMsg="No normal cases" />
                    </div>
                </div>
            )}
            {activeTab === 'all' && (
                <div className="tab-content">
                    <div className="card">
                        <div className="card-header"><h3 className="card-title">📋 All Appointments</h3></div>
                        <div className="queue-table-wrap">
                            <table className="table">
                                <thead>
                                    <tr><th>Queue</th><th>Patient</th><th>Date</th><th>Time</th><th>Priority</th><th>Status</th><th>Symptoms</th></tr>
                                </thead>
                                <tbody>
                                    {sortAppointmentsByQueue(myApts).map(apt => (
                                        <tr key={apt.id}>
                                            <td><span className="queue-table-badge">#{apt.queueNumber}</span></td>
                                            <td style={{ fontWeight: 600 }}>{apt.patientName}</td>
                                            <td>{formatDate(apt.date)}</td>
                                            <td>{apt.time}</td>
                                            <td><span className={`priority-badge priority-${apt.priority?.toLowerCase()}`}>{apt.priority}</span></td>
                                            <td><span className={`status-badge status-${apt.status}`}>{apt.status?.charAt(0).toUpperCase() + apt.status?.slice(1)}</span></td>
                                            <td style={{ textTransform: 'capitalize' }}>{apt.symptoms}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default DoctorDashboard;
