import React from 'react';
import { formatDate, getUrgencyIcon } from '../utils';

function AppointmentCard({ appointment, isDoctorView, onAccept, onReject, onReschedule }) {
    const priorityClass = appointment.priority?.toLowerCase() || 'normal';
    const statusColors = {
        pending: '#f59e0b',
        accepted: '#10b981',
        rejected: '#ef4444',
        rescheduled: '#6366f1',
        completed: '#3b82f6',
    };
    const statusColor = statusColors[appointment.status] || '#6b7280';

    return (
        <div className={`appt-card appt-${priorityClass}`}>
            {/* Queue badge */}
            {appointment.queueNumber && (
                <div className="queue-badge">
                    <span className="queue-label">Queue</span>
                    <span className="queue-num">#{appointment.queueNumber}</span>
                </div>
            )}

            {/* Priority ribbon */}
            <div className={`priority-ribbon priority-ribbon-${priorityClass}`}>
                {getUrgencyIcon(appointment.priority)} {appointment.priority}
            </div>

            {/* Main content */}
            <div className="appt-body">
                <div className="appt-name">
                    {isDoctorView ? appointment.patientName : `Dr. ${appointment.doctorName?.replace('Dr. ', '') || appointment.doctorName}`}
                </div>
                <div className="appt-dept">{appointment.department}</div>

                <div className="appt-meta-grid">
                    <div className="appt-meta-item">
                        <span className="meta-icon">📅</span>
                        <span>{formatDate(appointment.date)}</span>
                    </div>
                    <div className="appt-meta-item">
                        <span className="meta-icon">🕐</span>
                        <span>{appointment.time}</span>
                    </div>
                    {appointment.symptoms && (
                        <div className="appt-meta-item" style={{ gridColumn: '1/-1' }}>
                            <span className="meta-icon">🩺</span>
                            <span style={{ textTransform: 'capitalize' }}>{appointment.symptoms}</span>
                        </div>
                    )}
                </div>

                <div className="appt-status-row">
                    <span
                        className="appt-status-badge"
                        style={{ background: `${statusColor}18`, color: statusColor, border: `1px solid ${statusColor}40` }}
                    >
                        {appointment.status?.charAt(0).toUpperCase() + appointment.status?.slice(1)}
                    </span>
                </div>

                {appointment.rejectionReason && (
                    <div className="appt-rejection-note">
                        ❗ {appointment.rejectionReason}
                    </div>
                )}

                {isDoctorView && appointment.status === 'pending' && (
                    <div className="appt-action-row">
                        <button onClick={() => onAccept(appointment.id)} className="action-btn accept-btn">✓ Accept</button>
                        <button onClick={() => onReschedule(appointment.id)} className="action-btn reschedule-btn">📅 Reschedule</button>
                        <button onClick={() => onReject(appointment.id)} className="action-btn reject-btn">✕ Reject</button>
                    </div>
                )}
                {isDoctorView && appointment.status !== 'pending' && (
                    <div style={{ marginTop: '0.75rem', textAlign: 'center', fontSize: '0.8rem', color: '#6b7280' }}>
                        {appointment.status === 'accepted' ? '✅ Accepted' : appointment.status === 'rejected' ? '❌ Rejected' : `📌 ${appointment.status}`}
                    </div>
                )}
            </div>
        </div>
    );
}

export default AppointmentCard;
