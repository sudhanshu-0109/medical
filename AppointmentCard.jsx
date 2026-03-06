import React from 'react';
import { formatDate, getUrgencyIcon } from '../utils';

function AppointmentCard({ appointment, isDoctorView, onAccept, onReject, onReschedule }) {
  const priorityClass = appointment.priority.toLowerCase();

  return (
    <div className={`appointment-card ${priorityClass}`}>
      <div className="appointment-header">
        <div>
          <div className="appointment-patient">
            {isDoctorView ? appointment.patientName : `With ${appointment.doctorName}`}
          </div>
          <div className="appointment-doctor">
            {isDoctorView ? `${appointment.department}` : `${appointment.department}`}
          </div>
        </div>
        <span className={`priority-badge priority-${priorityClass}`}>
          {getUrgencyIcon(appointment.priority)} {appointment.priority}
        </span>
      </div>

      <div className="appointment-details">
        <div className="detail-item">
          <div className="detail-label">📅 Date</div>
          <div className="detail-value">{formatDate(appointment.date)}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">🕐 Time</div>
          <div className="detail-value">{appointment.time}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">🏥 Department</div>
          <div className="detail-value">{appointment.department}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label">📋 Status</div>
          <span className={`status-badge status-${appointment.status}`}>
            {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
          </span>
        </div>
      </div>

      {appointment.symptoms && (
        <div style={{
          background: 'rgba(0, 0, 0, 0.02)',
          padding: '0.75rem',
          borderRadius: '6px',
          marginTop: '1rem',
          fontSize: '0.85rem'
        }}>
          <strong style={{ color: '#6b7280' }}>Symptoms:</strong>
          <div style={{ marginTop: '0.25rem', color: '#1f2937', textTransform: 'capitalize' }}>
            {appointment.symptoms}
          </div>
        </div>
      )}

      {isDoctorView && (
        <div className="appointment-actions">
          <button onClick={() => onAccept(appointment.id)} className="btn btn-success" style={{ flex: 1 }}>
            ✓ Accept
          </button>
          <button onClick={() => onReschedule(appointment.id)} className="btn btn-warning" style={{ flex: 1 }}>
            📅 Reschedule
          </button>
          <button onClick={() => onReject(appointment.id)} className="btn btn-danger" style={{ flex: 1 }}>
            ✕ Reject
          </button>
        </div>
      )}
    </div>
  );
}

export default AppointmentCard;
