import React, { useState } from 'react';
import { sortAppointmentsByPriority, formatDate } from '../utils';

function AdminPanel({ patients, doctors, appointments, queries }) {
  const [activeTab, setActiveTab] = useState('patients');

  const emergencyAppointments = appointments.filter(apt => apt.priority === 'Emergency');
  const urgentAppointments = appointments.filter(apt => apt.priority === 'Urgent');
  const emergencyQueries = queries.filter(q => q.urgency === 'Emergency');

  return (
    <div className="container">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="welcome-text">🔐 Admin Control Panel</h1>
          <p className="welcome-subtitle">Hospital Management & Analytics</p>
        </div>

        {/* Admin Stats */}
        <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div className="card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>👥</div>
            <div className="detail-label">Total Patients</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#0f6ba5', marginTop: '0.5rem' }}>
              {patients.length}
            </div>
          </div>
          <div className="card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>👨‍⚕️</div>
            <div className="detail-label">Total Doctors</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#10b981', marginTop: '0.5rem' }}>
              {doctors.length}
            </div>
          </div>
          <div className="card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📅</div>
            <div className="detail-label">Total Appointments</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#0f6ba5', marginTop: '0.5rem' }}>
              {appointments.length}
            </div>
          </div>
          <div className="card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔴</div>
            <div className="detail-label">Emergency Cases</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ef4444', marginTop: '0.5rem' }}>
              {emergencyAppointments.length}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginTop: '2rem' }}>
          <div className="tabs">
            <button
              className={`tab-button ${activeTab === 'patients' ? 'active' : ''}`}
              onClick={() => setActiveTab('patients')}
            >
              👥 Patients ({patients.length})
            </button>
            <button
              className={`tab-button ${activeTab === 'doctors' ? 'active' : ''}`}
              onClick={() => setActiveTab('doctors')}
            >
              👨‍⚕️ Doctors ({doctors.length})
            </button>
            <button
              className={`tab-button ${activeTab === 'appointments' ? 'active' : ''}`}
              onClick={() => setActiveTab('appointments')}
            >
              📅 Appointments ({appointments.length})
            </button>
            <button
              className={`tab-button ${activeTab === 'queries' ? 'active' : ''}`}
              onClick={() => setActiveTab('queries')}
            >
              ❓ Queries ({queries.length})
            </button>
            <button
              className={`tab-button ${activeTab === 'emergency' ? 'active' : ''}`}
              onClick={() => setActiveTab('emergency')}
            >
              🔴 Emergency ({emergencyAppointments.length + emergencyQueries.length})
            </button>
          </div>

          {/* Patients Tab */}
          {activeTab === 'patients' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">👥 All Patients</h3>
                  <p className="card-subtitle">Registered patient accounts</p>
                </div>
                <div className="table-container">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>Email</th>
                        <th>Primary Symptoms</th>
                      </tr>
                    </thead>
                    <tbody>
                      {patients.map(patient => (
                        <tr key={patient.id}>
                          <td style={{ fontWeight: '500' }}>{patient.name}</td>
                          <td>{patient.age}</td>
                          <td>{patient.gender === 'M' ? 'Male' : patient.gender === 'F' ? 'Female' : 'Other'}</td>
                          <td>{patient.email}</td>
                          <td style={{ textTransform: 'capitalize' }}>{patient.symptoms}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Doctors Tab */}
          {activeTab === 'doctors' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">👨‍⚕️ All Doctors</h3>
                  <p className="card-subtitle">Registered medical practitioners</p>
                </div>
                <div className="table-container">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Specialization</th>
                        <th>Email</th>
                        <th>Appointments</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doctors.map(doctor => {
                        const doctorAppointments = appointments.filter(apt => apt.doctorId === doctor.id);
                        return (
                          <tr key={doctor.id}>
                            <td style={{ fontWeight: '500' }}>{doctor.name}</td>
                            <td>{doctor.specialization}</td>
                            <td>{doctor.email}</td>
                            <td>
                              <span style={{
                                background: 'rgba(15, 107, 165, 0.1)',
                                padding: '0.3rem 0.6rem',
                                borderRadius: '4px',
                                fontSize: '0.85rem',
                                fontWeight: '600',
                                color: '#0f6ba5'
                              }}>
                                {doctorAppointments.length}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Appointments Tab */}
          {activeTab === 'appointments' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">📅 All Appointments</h3>
                  <p className="card-subtitle">System-wide appointment records</p>
                </div>
                <div className="table-container">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Patient</th>
                        <th>Doctor</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Department</th>
                        <th>Priority</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortAppointmentsByPriority(appointments).map(apt => (
                        <tr key={apt.id}>
                          <td style={{ fontWeight: '500' }}>{apt.patientName}</td>
                          <td>{apt.doctorName}</td>
                          <td>{formatDate(apt.date)}</td>
                          <td>{apt.time}</td>
                          <td>{apt.department}</td>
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
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Queries Tab */}
          {activeTab === 'queries' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">❓ All Health Queries</h3>
                  <p className="card-subtitle">Patient health inquiries and concerns</p>
                </div>
                <div className="table-container">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Patient</th>
                        <th>Symptoms</th>
                        <th>Duration</th>
                        <th>Department</th>
                        <th>Urgency</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {queries.map(query => (
                        <tr key={query.id}>
                          <td style={{ fontWeight: '500' }}>{query.patientName}</td>
                          <td style={{ textTransform: 'capitalize' }}>{query.symptoms}</td>
                          <td>{query.duration}</td>
                          <td>{query.suggestedDepartment}</td>
                          <td>
                            <span className={`priority-badge priority-${query.urgency.toLowerCase()}`}>
                              {query.urgency}
                            </span>
                          </td>
                          <td>
                            <span className={`status-badge status-${query.status}`}>
                              {query.status.charAt(0).toUpperCase() + query.status.slice(1)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Emergency Cases Tab */}
          {activeTab === 'emergency' && (
            <div className="tab-content">
              <div style={{ display: 'grid', gap: '2rem' }}>
                {/* Emergency Appointments */}
                <div className="card">
                  <div className="card-header">
                    <h3 className="card-title">🔴 Emergency Appointments</h3>
                    <p className="card-subtitle">Immediate attention required</p>
                  </div>
                  {emergencyAppointments.length > 0 ? (
                    <div className="table-container">
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Patient</th>
                            <th>Doctor</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Symptoms</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {emergencyAppointments.map(apt => (
                            <tr key={apt.id} style={{ background: 'rgba(239, 68, 68, 0.03)' }}>
                              <td style={{ fontWeight: '600', color: '#991b1b' }}>{apt.patientName}</td>
                              <td>{apt.doctorName}</td>
                              <td>{formatDate(apt.date)}</td>
                              <td>{apt.time}</td>
                              <td style={{ textTransform: 'capitalize' }}>{apt.symptoms}</td>
                              <td>
                                <span className="status-badge" style={{
                                  background: 'rgba(239, 68, 68, 0.15)',
                                  color: '#991b1b'
                                }}>
                                  {apt.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="empty-state">
                      <div className="empty-icon">✅</div>
                      <div className="empty-title">No Emergency Appointments</div>
                    </div>
                  )}
                </div>

                {/* Emergency Queries */}
                <div className="card">
                  <div className="card-header">
                    <h3 className="card-title">🔴 Emergency Queries</h3>
                    <p className="card-subtitle">Urgent health concerns</p>
                  </div>
                  {emergencyQueries.length > 0 ? (
                    <div className="table-container">
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Patient</th>
                            <th>Age</th>
                            <th>Symptoms</th>
                            <th>Department</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {emergencyQueries.map(query => (
                            <tr key={query.id} style={{ background: 'rgba(239, 68, 68, 0.03)' }}>
                              <td style={{ fontWeight: '600', color: '#991b1b' }}>{query.patientName}</td>
                              <td>{query.age}</td>
                              <td style={{ textTransform: 'capitalize' }}>{query.symptoms}</td>
                              <td>{query.suggestedDepartment}</td>
                              <td>
                                <span className="status-badge" style={{
                                  background: 'rgba(239, 68, 68, 0.15)',
                                  color: '#991b1b'
                                }}>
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
                      <div className="empty-icon">✅</div>
                      <div className="empty-title">No Emergency Queries</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
