import React, { useState } from 'react';
import { getSpecializationFromSymptoms, getDoctorsBySpecialization } from '../utils';
import SymptomPicker from './SymptomPicker';

function QueryForm({ user, doctors, onSubmit }) {
    const [symptoms, setSymptoms] = useState('');
    const [formData, setFormData] = useState({
        duration: '1 day',
        urgency: 'Normal',
        additionalDetails: ''
    });
    const [suggestedDepartment, setSuggestedDepartment] = useState('');
    const [suggestedDoctors, setSuggestedDoctors] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const durations = ['1 day', '2-3 days', '1 week', '2 weeks', '1 month', 'More than 1 month'];

    const handleSymptomsChange = (val) => {
        setSymptoms(val);
        if (val.trim()) {
            const dept = getSpecializationFromSymptoms(val);
            setSuggestedDepartment(dept);
            setSuggestedDoctors(getDoctorsBySpecialization(doctors, dept));
        } else {
            setSuggestedDepartment('');
            setSuggestedDoctors([]);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!symptoms.trim()) { alert('Please select at least one symptom'); return; }
        try {
            await onSubmit({
                patientId: user.id, patientName: user.name,
                age: user.age, gender: user.gender,
                symptoms, duration: formData.duration,
                urgency: formData.urgency, additionalDetails: formData.additionalDetails,
                suggestedDepartment, contactNumber: user.email
            });
            setSymptoms('');
            setFormData({ duration: '1 day', urgency: 'Normal', additionalDetails: '' });
            setSuggestedDepartment('');
            setSuggestedDoctors([]);
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 4000);
        } catch (e) {
            setError(e?.message || 'Failed to submit query');
        }
    };

    return (
        <div className="card form-card">
            <div className="card-header">
                <h3 className="card-title">❓ Submit Health Query</h3>
                <p className="card-subtitle">Describe your symptoms to get personalised doctor recommendations</p>
            </div>

            {submitted && (
                <div className="alert alert-success">
                    ✅ Query submitted! Doctors will review and respond soon.
                </div>
            )}
            {error && <div className="alert alert-error">⚠️ {error}</div>}

            <form onSubmit={handleSubmit}>
                {/* Pre-filled patient info */}
                <div className="patient-info-banner">
                    <span>👤 <strong>{user.name}</strong></span>
                    <span>🎂 {user.age} yrs</span>
                    <span>{user.gender === 'M' ? '♂️ Male' : user.gender === 'F' ? '♀️ Female' : '⚧ Other'}</span>
                    <span>📧 {user.email}</span>
                </div>

                <div className="form-group">
                    <label>Select Your Symptoms *</label>
                    <SymptomPicker
                        value={symptoms}
                        onChange={handleSymptomsChange}
                        placeholder="Tap symptoms that apply to you"
                    />
                </div>

                {suggestedDepartment && (
                    <div className="dept-suggestion-banner">
                        <div>
                            <span>💡 Suggested Department: <strong>{suggestedDepartment}</strong></span>
                        </div>
                        {suggestedDoctors.length > 0 && (
                            <div className="suggested-docs-row">
                                {suggestedDoctors.map(d => (
                                    <span key={d.id} className="suggested-doc-chip">{d.name}</span>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                <div className="form-group grid-2">
                    <div>
                        <label htmlFor="q-duration">Duration of Problem *</label>
                        <select id="q-duration" name="duration" value={formData.duration} onChange={handleChange} required>
                            {durations.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="q-urgency">Urgency Level *</label>
                        <select id="q-urgency" name="urgency" value={formData.urgency} onChange={handleChange} required>
                            <option value="Normal">🟢 Normal</option>
                            <option value="Urgent">🟡 Urgent</option>
                            <option value="Emergency">🔴 Emergency</option>
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="q-details">Additional Details (Optional)</label>
                    <textarea
                        id="q-details" name="additionalDetails"
                        placeholder="Any other information — medications you take, past medical history, etc."
                        value={formData.additionalDetails}
                        onChange={handleChange}
                        style={{ minHeight: '100px' }}
                    />
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                    📤 Submit Query
                </button>
            </form>
        </div>
    );
}

export default QueryForm;
