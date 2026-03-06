import React, { useState } from 'react';
import { getSpecializationFromSymptoms, getDoctorsBySpecialization } from '../utils';

function QueryForm({ user, doctors, onSubmit }) {
  const [formData, setFormData] = useState({
    symptoms: '',
    duration: '1 day',
    urgency: 'Normal',
    additionalDetails: ''
  });
  const [suggestedDepartment, setSuggestedDepartment] = useState('');
  const [suggestedDoctors, setSuggestedDoctors] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const durations = [
    '1 day',
    '2-3 days',
    '1 week',
    '2 weeks',
    '1 month',
    'More than 1 month'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Update suggestions when symptoms change
    if (name === 'symptoms' && value.trim()) {
      const department = getSpecializationFromSymptoms(value);
      setSuggestedDepartment(department);
      const docs = getDoctorsBySpecialization(doctors, department);
      setSuggestedDoctors(docs);
    } else if (name === 'symptoms' && !value.trim()) {
      setSuggestedDepartment('');
      setSuggestedDoctors([]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.symptoms.trim()) {
      alert('Please describe your symptoms');
      return;
    }

    const queryData = {
      patientName: user.name,
      age: user.age,
      gender: user.gender,
      symptoms: formData.symptoms,
      duration: formData.duration,
      urgency: formData.urgency,
      additionalDetails: formData.additionalDetails,
      suggestedDepartment: suggestedDepartment,
      contactNumber: user.email
    };

    onSubmit(queryData);

    // Reset form
    setFormData({
      symptoms: '',
      duration: '1 day',
      urgency: 'Normal',
      additionalDetails: ''
    });
    setSuggestedDepartment('');
    setSuggestedDoctors([]);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">❓ Submit Health Query</h3>
        <p className="card-subtitle">Describe your symptoms and get doctor recommendations</p>
      </div>

      {submitted && (
        <div className="alert alert-success">
          ✓ Your query has been submitted successfully! Doctors will review it shortly.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group grid-2">
          <div>
            <label>Patient Name</label>
            <input type="text" value={user.name} disabled style={{ color: '#9ca3af' }} />
          </div>
          <div>
            <label>Contact Number/Email</label>
            <input type="text" value={user.email} disabled style={{ color: '#9ca3af' }} />
          </div>
        </div>

        <div className="form-group grid-2">
          <div>
            <label>Age</label>
            <input type="text" value={user.age} disabled style={{ color: '#9ca3af' }} />
          </div>
          <div>
            <label>Gender</label>
            <input
              type="text"
              value={user.gender === 'M' ? 'Male' : user.gender === 'F' ? 'Female' : 'Other'}
              disabled
              style={{ color: '#9ca3af' }}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="symptoms">Describe Your Symptoms *</label>
          <textarea
            id="symptoms"
            name="symptoms"
            placeholder="E.g., headache, fever, chest pain, skin rash, etc."
            value={formData.symptoms}
            onChange={handleChange}
            required
          />
        </div>

        {/* Suggested Department */}
        {suggestedDepartment && (
          <div style={{
            background: 'rgba(15, 107, 165, 0.05)',
            border: '1px solid rgba(15, 107, 165, 0.3)',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1.5rem'
          }}>
            <div style={{ marginBottom: '0.75rem' }}>
              <strong style={{ color: '#0f6ba5' }}>💡 Suggested Department: {suggestedDepartment}</strong>
            </div>
            {suggestedDoctors.length > 0 && (
              <div>
                <strong style={{ fontSize: '0.9rem', color: '#0f6ba5' }}>Doctors in this department:</strong>
                <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {suggestedDoctors.map(doc => (
                    <span
                      key={doc.id}
                      style={{
                        background: 'white',
                        padding: '0.4rem 0.75rem',
                        borderRadius: '6px',
                        fontSize: '0.85rem',
                        border: '1px solid rgba(15, 107, 165, 0.2)'
                      }}
                    >
                      {doc.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="form-group grid-2">
          <div>
            <label htmlFor="duration">Duration of Problem *</label>
            <select
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              required
            >
              {durations.map(duration => (
                <option key={duration} value={duration}>{duration}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="urgency">Urgency Level *</label>
            <select
              id="urgency"
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              required
            >
              <option value="Normal">🟢 Normal</option>
              <option value="Urgent">🟡 Urgent</option>
              <option value="Emergency">🔴 Emergency</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="additionalDetails">Additional Details (Optional)</label>
          <textarea
            id="additionalDetails"
            name="additionalDetails"
            placeholder="Any other information that might be helpful?"
            value={formData.additionalDetails}
            onChange={handleChange}
            style={{ minHeight: '100px' }}
          />
        </div>

        <div className="btn-group">
          <button type="submit" className="btn btn-primary">
            📤 Submit Query
          </button>
        </div>
      </form>
    </div>
  );
}

export default QueryForm;
