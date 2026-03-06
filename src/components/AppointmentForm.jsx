import React, { useState } from 'react';
import { getSpecializationFromSymptoms, getDoctorsBySpecialization } from '../utils';
import SymptomPicker from './SymptomPicker';

function AppointmentForm({ user, doctors, onSubmit }) {
    const [symptoms, setSymptoms] = useState('');
    const [formData, setFormData] = useState({
        department: '',
        doctorId: '',
        date: '',
        time: '',
        priority: 'Normal'
    });
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const timeSlots = [
        '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
        '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM'
    ];

    const handleSymptomsChange = (val) => {
        setSymptoms(val);
        if (val.trim()) {
            const dept = getSpecializationFromSymptoms(val);
            const docs = getDoctorsBySpecialization(doctors, dept);
            setFormData(prev => ({
                ...prev,
                department: dept,
                doctorId: docs.length > 0 ? String(docs[0].id) : ''
            }));
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'department') {
            const docs = getDoctorsBySpecialization(doctors, value);
            setFormData(prev => ({ ...prev, department: value, doctorId: docs.length > 0 ? String(docs[0].id) : '' }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!symptoms.trim()) { setError('Please select at least one symptom'); return; }
        if (!formData.department || !formData.doctorId || !formData.date || !formData.time) {
            setError('Please fill in all required fields'); return;
        }
        const doc = doctors.find(d => d.id === parseInt(formData.doctorId));
        try {
            await onSubmit({
                patientId: user.id, patientName: user.name,
                doctorId: parseInt(formData.doctorId), doctorName: doc?.name || '',
                department: formData.department, symptoms,
                date: formData.date, time: formData.time,
                priority: formData.priority, status: 'pending'
            });
            setSymptoms('');
            setFormData({ department: '', doctorId: '', date: '', time: '', priority: 'Normal' });
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 4000);
        } catch (e) {
            setError(e?.message || 'Failed to book appointment');
        }
    };

    const getAllDepts = () => [...new Set(doctors.map(d => d.specialization))].sort();
    const deptDoctors = formData.department ? getDoctorsBySpecialization(doctors, formData.department) : doctors;

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T')[0];

    return (
        <div className="card form-card">
            <div className="card-header">
                <h3 className="card-title">📅 Book an Appointment</h3>
                <p className="card-subtitle">Select your symptoms and schedule a consultation</p>
            </div>

            {submitted && (
                <div className="alert alert-success">
                    ✅ Appointment booked successfully! Your queue number has been assigned. The doctor will confirm soon.
                </div>
            )}
            {error && <div className="alert alert-error">⚠️ {error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Select Your Symptoms *</label>
                    <SymptomPicker
                        value={symptoms}
                        onChange={handleSymptomsChange}
                        placeholder="Click on symptoms to select them. We'll auto-detect your department."
                    />
                </div>

                {formData.department && (
                    <div className="dept-suggestion-banner">
                        <span>🏥</span>
                        <span>Suggested Department: <strong>{formData.department}</strong></span>
                    </div>
                )}

                <div className="form-group grid-2">
                    <div>
                        <label htmlFor="apt-dept">Department *</label>
                        <select id="apt-dept" name="department" value={formData.department} onChange={handleChange} required>
                            <option value="">— Select Department —</option>
                            {getAllDepts().map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="apt-doctor">Doctor *</label>
                        <select id="apt-doctor" name="doctorId" value={formData.doctorId} onChange={handleChange} required>
                            <option value="">— Select Doctor —</option>
                            {deptDoctors.map(d => (
                                <option key={d.id} value={d.id}>{d.name} ({d.experience || ''})</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="form-group grid-2">
                    <div>
                        <label htmlFor="apt-date">Preferred Date *</label>
                        <input id="apt-date" type="date" name="date" value={formData.date} onChange={handleChange} min={minDate} required />
                    </div>
                    <div>
                        <label htmlFor="apt-time">Time Slot *</label>
                        <select id="apt-time" name="time" value={formData.time} onChange={handleChange} required>
                            <option value="">— Select Time —</option>
                            {timeSlots.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="apt-priority">Priority Level *</label>
                    <div className="priority-selector">
                        {['Normal', 'Urgent', 'Emergency'].map(p => (
                            <div
                                key={p}
                                className={`priority-option ${formData.priority === p ? 'selected' : ''} priority-opt-${p.toLowerCase()}`}
                                onClick={() => setFormData(prev => ({ ...prev, priority: p }))}
                            >
                                {p === 'Normal' ? '🟢' : p === 'Urgent' ? '🟡' : '🔴'} {p}
                            </div>
                        ))}
                    </div>
                    <p style={{ fontSize: '0.82rem', color: '#6b7280', marginTop: '0.5rem' }}>
                        Select "Emergency" only if you need immediate medical attention
                    </p>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                    📅 Book Appointment
                </button>
            </form>
        </div>
    );
}

export default AppointmentForm;
