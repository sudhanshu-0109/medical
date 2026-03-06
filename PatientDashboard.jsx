import React, { useState } from 'react';
import QueryForm from './QueryForm';
import AppointmentForm from './AppointmentForm';
import AppointmentCard from './AppointmentCard';
import { sortAppointmentsByPriority, formatDate, formatTime } from '../utils';

function PatientDashboard({
  user,
  patients,
  doctors,
  appointments,
  queries,
  onSubmitQuery,
  onBookAppointment
}) {
  const [activeTab, setActiveTab] = useState('appointments');
  const [successMessage, setSuccessMessage] = useState('');

  // Get patient's appointments
  const patientAppointments = appointments.filter(apt => apt.patientId === user.id);
  const sortedAppointments = sortAppointmentsByPriority(patientAppointments);

  // Get patient's queries
  const patientQueries = queries.filter(q => q.patientId === user.id);

  const handleQuerySubmit = (queryData) => {
    const newQuery = onSubmitQuery({
      ...queryData,
      patientId: user.id,
    });
    setSuccessMessage('Query submitted successfully! Doctors will review and respond soon.');
    setTimeout(() => setSuccessMessage(''), 3000);
    return newQuery;
  };

  const handleAppointmentSubmit = (appointmentData) => {
    const newAppointment = onBookAppointment({
      ...appointmentData,
      patientId: user.id,
      patientName: user.name,
    });
    setSuccessMessage('Appointment booked successfully! Please wait for doctor confirmation.');
    setTimeout(() => setSuccessMessage(''), 3000);
    return newAppointment;
  };

  return (
    <div className="container">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="welcome-text">Welcome back, {user.name}!</h1>
          <p className="welcome-subtitle">Manage your health queries and appointments</p>
        </div>

        {successMessage && (
          <div className="alert alert-success">
            {successMessage}
          </div>
        )}

        {/* Patient Profile Card */}
        <div className="dashboard-grid">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">👤 Your Profile</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.25rem' }}>Name</div>
                <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>{user.name}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.25rem' }}>Email</div>
                <div style={{ fontSize: '0.95rem', color: '#1f2937' }}>{user.email}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.25rem' }}>Age</div>
                <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>{user.age} years</div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.25rem' }}>Gender</div>
                <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>{user.gender === 'M' ? 'Male' : user.gender === 'F' ? 'Female' : 'Other'}</div>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <div style={{ fontSize: '0.8rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.25rem' }}>Primary Symptoms</div>
                <div style={{ fontSize: '0.95rem', color: '#1f2937', textTransform: 'capitalize' }}>{user.symptoms || 'Not specified'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div style={{ marginTop: '2rem' }}>
          <div className="tabs">
            <button
              className={`tab-button ${activeTab === 'appointments' ? 'active' : ''}`}
              onClick={() => setActiveTab('appointments')}
            >
              📅 My Appointments ({patientAppointments.length})
            </button>
            <button
              className={`tab-button ${activeTab === 'book' ? 'active' : ''}`}
              onClick={() => setActiveTab('book')}
            >
              ➕ Book Appointment
            </button>
            <button
              className={`tab-button ${activeTab === 'query' ? 'active' : ''}`}
              onClick={() => setActiveTab('query')}
            >
              ❓ Submit Query
            </button>
            <button
              className={`tab-button ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              📋 Query History ({patientQueries.length})
            </button>
          </div>

          {/* My Appointments Tab */}
          {activeTab === 'appointments' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">📅 Your Appointments</h3>
                  <p className="card-subtitle">View and manage your scheduled appointments</p>
                </div>
                {sortedAppointments.length > 0 ? (
                  <div className="dashboard-grid">
                    {sortedAppointments.map(apt => (
                      <AppointmentCard key={apt.id} appointment={apt} isDoctorView={false} />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">📭</div>
                    <div className="empty-title">No Appointments Yet</div>
                    <p className="empty-description">You haven't booked any appointments yet. Click on "Book Appointment" to schedule one.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Book Appointment Tab */}
          {activeTab === 'book' && (
            <div className="tab-content">
              <AppointmentForm
                user={user}
                doctors={doctors}
                onSubmit={handleAppointmentSubmit}
              />
            </div>
          )}

          {/* Submit Query Tab */}
          {activeTab === 'query' && (
            <div className="tab-content">
              <QueryForm
                user={user}
                doctors={doctors}
                onSubmit={handleQuerySubmit}
              />
            </div>
          )}

          {/* Query History Tab */}
          {activeTab === 'history' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">📋 Your Queries</h3>
                  <p className="card-subtitle">Track all your submitted health queries</p>
                </div>
                {patientQueries.length > 0 ? (
                  <div className="table-container">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Symptoms</th>
                          <th>Duration</th>
                          <th>Urgency</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {patientQueries.map(query => (
                          <tr key={query.id}>
                            <td>{formatDate(query.createdAt)}</td>
                            <td style={{ textTransform: 'capitalize' }}>{query.symptoms}</td>
                            <td>{query.duration}</td>
                            <td>
                              <span className={`priority-badge priority-${query.urgency.toLowerCase()}`}>
                                {query.urgency}
                              </span>
                            </td>
                            <td>
                              <span className={`status-badge status-${query.status}`}>
                                {query.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">📭</div>
                    <div className="empty-title">No Queries Yet</div>
                    <p className="empty-description">You haven't submitted any health queries yet. Click on "Submit Query" to get started.</p>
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

export default PatientDashboard;
