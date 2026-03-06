import React, { useState } from 'react';
import { getSpecializationFromSymptoms, getDoctorsBySpecialization } from '../utils';

function AppointmentForm({ user, doctors, onSubmit }) {
  const [formData, setFormData] = useState({
    symptoms: '',
    department: '',
    doctorId: '',
    date: '',
    time: '',
    priority: 'Normal'
  });
  const [suggestedDepartment, setSuggestedDepartment] = useState('');
  const [suggestedDoctors, setSuggestedDoctors] = useState([]);
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM'
  ];

  const handleSymptomChange = (e) => {
    const symptoms = e.target.value;
    setFormData({ ...formData, symptoms });

    if (symptoms.trim()) {
      const department = getSpecializationFromSymptoms(symptoms);
      setSuggestedDepartment(department);
      const docs = getDoctorsBySpecialization(doctors, department);
      setSuggestedDoctors(docs);
      setFormData(prev => ({ ...prev, department }));
    } else {
      setSuggestedDepartment('');
      setSuggestedDoctors([]);
    }
  };

  const handleDepartmentChange = (e) => {
    const department = e.target.value;
    setFormData({ ...formData, department, doctorId: '' });
    
    const docs = getDoctorsBySpecialization(doctors, department);
    setAvailableDoctors(docs);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.symptoms || !formData.department || !formData.doctorId || !formData.date || !formData.time) {
      alert('Please fill in all required fields');
      return;
    }

    const selectedDoctor = doctors.find(d => d.id === parseInt(formData.doctorId));

    const appointmentData = {
      patientId: user.id,
      patientName: user.name,
      doctorId: parseInt(formData.doctorId),
      doctorName: selectedDoctor.name,
      department: formData.department,
      symptoms: formData.symptoms,
      date: formData.date,
      time: formData.time,
      priority: formData.priority,
      status: 'pending'
    };

    onSubmit(appointmentData);

    // Reset form
    setFormData({
      symptoms: '',
      department: '',
      doctorId: '',
      date: '',
      time: '',
      priority: 'Normal'
    });
    setSuggestedDepartment('');
    setSuggestedDoctors([]);
    setAvailableDoctors([]);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const getAllDepartments = () => {
    const unique = [...new Set(doctors.map(d => d.specialization))];
    return unique.sort();
  };

  // Get tomorrow's date as minimum date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">📅 Book an Appointment</h3>
        <p className="card-subtitle">Schedule a consultation with a specialist</p>
      </div>

      {submitted && (
        <div className="alert alert-success">
          ✓ Appointment booked successfully! The doctor will review your request soon.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="symptoms">Describe Your Symptoms *</label>
          <input
            id="symptoms"
            type="text"
            name="symptoms"
            placeholder="E.g., chest pain, fever, headache"
            value={formData.symptoms}
            onChange={handleSymptomChange}
            required
          />
        </div>

        {/* Auto-suggested Department */}
        {suggestedDepartment && (
          <div style={{
            background: 'rgba(16, 185, 129, 0.05)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1.5rem'
          }}>
            <strong style={{ color: '#047857' }}>✓ Suggested Department: {suggestedDepartment}</strong>
          </div>
        )}

        <div className="form-group grid-2">
          <div>
            <label htmlFor="department">Select Department *</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleDepartmentChange}
              required
            >
              <option value="">-- Select Department --</option>
              {getAllDepartments().map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="doctorId">Select Doctor *</label>
            <select
              id="doctorId"
              name="doctorId"
              value={formData.doctorId}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Doctor --</option>
              {(availableDoctors.length > 0 ? availableDoctors : doctors).map(doc => (
                <option key={doc.id} value={doc.id}>
                  {doc.name} ({doc.specialization})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group grid-2">
          <div>
            <label htmlFor="date">Preferred Date *</label>
            <input
              id="date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={minDate}
              required
            />
          </div>

          <div>
            <label htmlFor="time">Preferred Time Slot *</label>
            <select
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Time --</option>
              {timeSlots.map(slot => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority Level *</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            required
          >
            <option value="Normal">🟢 Normal</option>
            <option value="Urgent">🟡 Urgent</option>
            <option value="Emergency">🔴 Emergency</option>
          </select>
          <p style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '0.5rem' }}>
            Select "Emergency" if you require immediate medical attention
          </p>
        </div>

        <div className="btn-group">
          <button type="submit" className="btn btn-primary">
            📅 Book Appointment
          </button>
        </div>
      </form>
    </div>
  );
}

export default AppointmentForm;
