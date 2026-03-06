import React, { useState } from 'react';
import AppointmentCard from './AppointmentCard';
import { sortAppointmentsByPriority, formatDate } from '../utils';

function DoctorDashboard({ user, appointments, onUpdateAppointment }) {
  const [activeTab, setActiveTab] = useState('emergency');
  const [updateMessage, setUpdateMessage] = useState('');

  // Get appointments for this doctor
  const doctorAppointments = appointments.filter(apt => apt.doctorId === user.id);
  
  // Sort by priority
  const sortedAppointments = sortAppointmentsByPriority(doctorAppointments);

  // Filter by priority
  const emergencyAppointments = sortedAppointments.filter(apt => apt.priority === 'Emergency');
  const urgentAppointments = sortedAppointments.filter(apt => apt.priority === 'Urgent');
  const normalAppointments = sortedAppointments.filter(apt => apt.priority === 'Normal');

  const handleAcceptAppointment = (appointmentId) => {
    onUpdateAppointment(appointmentId, { status: 'accepted' });
    setUpdateMessage('Appointment accepted successfully!');
    setTimeout(() => setUpdateMessage(''), 2000);
  };

  const handleRejectAppointment = (appointmentId) => {
    const reason = prompt('Please provide a reason for rejection:');
    if (reason) {
      onUpdateAppointment(appointmentId, { status: 'rejected', rejectionReason: reason });
      setUpdateMessage('Appointment rejected.');
      setTimeout(() => setUpdateMessage(''), 2000);
    }
  };

  const handleRescheduleAppointment = (appointmentId) => {
    const newDate = prompt('Enter new date (YYYY-MM-DD):');
    const newTime = prompt('Enter new time (HH:MM AM/PM):');
    if (newDate && newTime) {
      onUpdateAppointment(appointmentId, { date: newDate, time: newTime, status: 'rescheduled' });
      setUpdateMessage('Appointment rescheduled successfully!');
      setTimeout(() => setUpdateMessage(''), 2000);
    }
  };

  const countAppointmentsByStatus = (status) => {
    return doctorAppointments.filter(apt => apt.status === status).length;
  };

  return (
    <div className="container">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="welcome-text">Welcome, {user.name}!</h1>
          <p className="welcome-subtitle">{user.specialization} Specialist</p>
        </div>

        {updateMessage && (
          <div className="alert alert-success">
            {updateMessage}
          </div>
        )}

        {/* Doctor Stats */}
        <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div className="card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔴</div>
            <div className="detail-label">Emergency Cases</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ef4444', marginTop: '0.5rem' }}>
              {emergencyAppointments.length}
            </div>
          </div>
          <div className="card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🟡</div>
            <div className="detail-label">Urgent Cases</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#f59e0b', marginTop: '0.5rem' }}>
              {urgentAppointments.length}
            </div>
          </div>
          <div className="card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🟢</div>
            <div className="detail-label">Normal Cases</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#10b981', marginTop: '0.5rem' }}>
              {normalAppointments.length}
            </div>
          </div>
          <div className="card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📋</div>
            <div className="detail-label">Total Appointments</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#0f6ba5', marginTop: '0.5rem' }}>
              {doctorAppointments.length}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginTop: '2rem' }}>
          <div className="tabs">
            <button
              className={`tab-button ${activeTab === 'emergency' ? 'active' : ''}`}
              onClick={() => setActiveTab('emergency')}
            >
              🔴 Emergency ({emergencyAppointments.length})
            </button>
            <button
              className={`tab-button ${activeTab === 'urgent' ? 'active' : ''}`}
              onClick={() => setActiveTab('urgent')}
            >
              🟡 Urgent ({urgentAppointments.length})
            </button>
            <button
              className={`tab-button ${activeTab === 'normal' ? 'active' : ''}`}
              onClick={() => setActiveTab('normal')}
            >
              🟢 Normal ({normalAppointments.length})
            </button>
            <button
              className={`tab-button ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              📋 All Appointments
            </button>
          </div>

          {/* Emergency Appointments */}
          {activeTab === 'emergency' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">🔴 Emergency Cases</h3>
                  <p className="card-subtitle">Require immediate attention</p>
                </div>
                {emergencyAppointments.length > 0 ? (
                  <div className="dashboard-grid">
                    {emergencyAppointments.map(apt => (
                      <AppointmentCard
                        key={apt.id}
                        appointment={apt}
                        isDoctorView={true}
                        onAccept={handleAcceptAppointment}
                        onReject={handleRejectAppointment}
                        onReschedule={handleRescheduleAppointment}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">✅</div>
                    <div className="empty-title">No Emergency Cases</div>
                    <p className="empty-description">You have no emergency appointments at the moment.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Urgent Appointments */}
          {activeTab === 'urgent' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">🟡 Urgent Cases</h3>
                  <p className="card-subtitle">Require timely attention</p>
                </div>
                {urgentAppointments.length > 0 ? (
                  <div className="dashboard-grid">
                    {urgentAppointments.map(apt => (
                      <AppointmentCard
                        key={apt.id}
                        appointment={apt}
                        isDoctorView={true}
                        onAccept={handleAcceptAppointment}
                        onReject={handleRejectAppointment}
                        onReschedule={handleRescheduleAppointment}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">✅</div>
                    <div className="empty-title">No Urgent Cases</div>
                    <p className="empty-description">You have no urgent appointments scheduled.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Normal Appointments */}
          {activeTab === 'normal' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">🟢 Normal Cases</h3>
                  <p className="card-subtitle">Regular consultations</p>
                </div>
                {normalAppointments.length > 0 ? (
                  <div className="dashboard-grid">
                    {normalAppointments.map(apt => (
                      <AppointmentCard
                        key={apt.id}
                        appointment={apt}
                        isDoctorView={true}
                        onAccept={handleAcceptAppointment}
                        onReject={handleRejectAppointment}
                        onReschedule={handleRescheduleAppointment}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">✅</div>
                    <div className="empty-title">No Normal Cases</div>
                    <p className="empty-description">You have no normal priority appointments.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* All Appointments */}
          {activeTab === 'all' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">📋 All Appointments</h3>
                  <p className="card-subtitle">View all your appointments sorted by priority</p>
                </div>
                {sortedAppointments.length > 0 ? (
                  <div className="table-container">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Patient</th>
                          <th>Date</th>
                          <th>Time</th>
                          <th>Priority</th>
                          <th>Status</th>
                          <th>Symptoms</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedAppointments.map(apt => (
                          <tr key={apt.id}>
                            <td style={{ fontWeight: '500' }}>{apt.patientName}</td>
                            <td>{formatDate(apt.date)}</td>
                            <td>{apt.time}</td>
                            <td>
                              <span className={`priority-badge priority-${apt.priority.toLowerCase()}`}>
                                {apt.priority}
                              </span>
                            </td>
                            <td>
                              <span className={`status-badge status-${apt.status}`}>
                                {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                              </span>
                            </td>
                            <td style={{ textTransform: 'capitalize' }}>{apt.symptoms}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">📭</div>
                    <div className="empty-title">No Appointments</div>
                    <p className="empty-description">You have no appointments scheduled.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;
