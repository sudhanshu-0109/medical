// Symptom to specialization mapping
const symptomToSpecialization = {
  'chest pain': 'Cardiology',
  'heart pain': 'Cardiology',
  'chest discomfort': 'Cardiology',
  'cardiac': 'Cardiology',
  
  'fever': 'General Medicine',
  'general': 'General Medicine',
  'cold': 'General Medicine',
  'fatigue': 'General Medicine',
  'weakness': 'General Medicine',
  
  'cough': 'Pulmonology',
  'breathing': 'Pulmonology',
  'shortness of breath': 'Pulmonology',
  'asthma': 'Pulmonology',
  'lung': 'Pulmonology',
  
  'joint pain': 'Orthopedics',
  'bone pain': 'Orthopedics',
  'fracture': 'Orthopedics',
  'knee': 'Orthopedics',
  'back pain': 'Orthopedics',
  'shoulder': 'Orthopedics',
  
  'skin rash': 'Dermatology',
  'acne': 'Dermatology',
  'skin allergy': 'Dermatology',
  'eczema': 'Dermatology',
  'psoriasis': 'Dermatology',
  'skin': 'Dermatology',
  
  'tooth pain': 'Dentist',
  'gum pain': 'Dentist',
  'dental': 'Dentist',
  'toothache': 'Dentist',
  
  'headache': 'Neurology',
  'migraine': 'Neurology',
  'migraine attacks': 'Neurology',
  'dizziness': 'Neurology',
  'epilepsy': 'Neurology',
  'stroke': 'Neurology',
  
  'eye irritation': 'Ophthalmology',
  'blurred vision': 'Ophthalmology',
  'vision': 'Ophthalmology',
  'eye': 'Ophthalmology',
  'cataracts': 'Ophthalmology',
};

export const getSpecializationFromSymptoms = (symptoms) => {
  if (!symptoms || symptoms.trim() === '') {
    return 'General Medicine';
  }

  const lowerSymptoms = symptoms.toLowerCase();
  
  // Check for exact or partial matches
  for (const [key, specialization] of Object.entries(symptomToSpecialization)) {
    if (lowerSymptoms.includes(key)) {
      return specialization;
    }
  }

  // Default to General Medicine if no match found
  return 'General Medicine';
};

export const getDoctorsBySpecialization = (doctors, specialization) => {
  return doctors.filter(doc => doc.specialization === specialization);
};

export const getUrgencyColor = (priority) => {
  switch (priority?.toLowerCase()) {
    case 'emergency':
      return '#ef4444';
    case 'urgent':
      return '#f59e0b';
    case 'normal':
      return '#10b981';
    default:
      return '#6b7280';
  }
};

export const getUrgencyIcon = (priority) => {
  switch (priority?.toLowerCase()) {
    case 'emergency':
      return '🔴';
    case 'urgent':
      return '🟡';
    case 'normal':
      return '🟢';
    default:
      return '⚪';
  }
};

export const sortAppointmentsByPriority = (appointments) => {
  const priorityOrder = { 'Emergency': 0, 'Urgent': 1, 'Normal': 2 };
  return [...appointments].sort((a, b) => 
    (priorityOrder[a.priority] || 3) - (priorityOrder[b.priority] || 3)
  );
};

export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

export const formatTime = (timeString) => {
  // If it's already in HH:MM AM/PM format, return as is
  if (timeString.includes(':')) {
    return timeString;
  }
  return timeString;
};
