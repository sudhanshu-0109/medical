import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import AdminPanel from './components/AdminPanel';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [queries, setQueries] = useState([]);

  // Initialize with mock data
  useEffect(() => {
    const mockPatients = [
      { id: 1, name: 'Rahul Sharma', email: 'rahul@patient.com', password: 'patient123', age: 35, gender: 'M', symptoms: 'chest pain' },
      { id: 2, name: 'Amit Kumar', email: 'amit@patient.com', password: 'patient123', age: 28, gender: 'M', symptoms: 'fever' },
      { id: 3, name: 'Priya Singh', email: 'priya@patient.com', password: 'patient123', age: 31, gender: 'F', symptoms: 'skin rash' },
      { id: 4, name: 'Neha Patel', email: 'neha@patient.com', password: 'patient123', age: 42, gender: 'F', symptoms: 'joint pain' },
      { id: 5, name: 'Rohit Gupta', email: 'rohit@patient.com', password: 'patient123', age: 38, gender: 'M', symptoms: 'migraine' },
      { id: 6, name: 'Anjali Verma', email: 'anjali@patient.com', password: 'patient123', age: 26, gender: 'F', symptoms: 'tooth pain' },
      { id: 7, name: 'Vikram Shah', email: 'vikram@patient.com', password: 'patient123', age: 45, gender: 'M', symptoms: 'cough' },
      { id: 8, name: 'Karan Malhotra', email: 'karan@patient.com', password: 'patient123', age: 33, gender: 'M', symptoms: 'breathing issue' },
      { id: 9, name: 'Megha Kapoor', email: 'megha@patient.com', password: 'patient123', age: 29, gender: 'F', symptoms: 'acne' },
      { id: 10, name: 'Sanjay Reddy', email: 'sanjay@patient.com', password: 'patient123', age: 50, gender: 'M', symptoms: 'bone fracture pain' },
      { id: 11, name: 'Pooja Iyer', email: 'pooja@patient.com', password: 'patient123', age: 34, gender: 'F', symptoms: 'blurred vision' },
      { id: 12, name: 'Rakesh Mishra', email: 'rakesh@patient.com', password: 'patient123', age: 41, gender: 'M', symptoms: 'eye irritation' },
      { id: 13, name: 'Sneha Agarwal', email: 'sneha@patient.com', password: 'patient123', age: 27, gender: 'F', symptoms: 'headache' },
      { id: 14, name: 'Ankit Jain', email: 'ankit@patient.com', password: 'patient123', age: 36, gender: 'M', symptoms: 'heart pain' },
      { id: 15, name: 'Divya Nair', email: 'divya@patient.com', password: 'patient123', age: 44, gender: 'F', symptoms: 'gum pain' },
      { id: 16, name: 'Tarun Bansal', email: 'tarun@patient.com', password: 'patient123', age: 32, gender: 'M', symptoms: 'severe cough' },
      { id: 17, name: 'Shweta Chatterjee', email: 'shweta@patient.com', password: 'patient123', age: 30, gender: 'F', symptoms: 'skin allergy' },
      { id: 18, name: 'Manoj Yadav', email: 'manoj@patient.com', password: 'patient123', age: 47, gender: 'M', symptoms: 'knee pain' },
      { id: 19, name: 'Nisha Khanna', email: 'nisha@patient.com', password: 'patient123', age: 25, gender: 'F', symptoms: 'fever and weakness' },
      { id: 20, name: 'Abhishek Soni', email: 'abhishek@patient.com', password: 'patient123', age: 39, gender: 'M', symptoms: 'migraine attacks' },
    ];

    const mockDoctors = [
      { id: 1, name: 'Dr Rajesh Sharma', specialization: 'Cardiology', email: 'rajesh@hospital.com', password: 'doctor123' },
      { id: 2, name: 'Dr Meera Kapoor', specialization: 'Dermatology', email: 'meera@hospital.com', password: 'doctor123' },
      { id: 3, name: 'Dr Arjun Patel', specialization: 'Orthopedics', email: 'arjun@hospital.com', password: 'doctor123' },
      { id: 4, name: 'Dr Kavita Nair', specialization: 'Neurology', email: 'kavita@hospital.com', password: 'doctor123' },
      { id: 5, name: 'Dr Rahul Verma', specialization: 'Pulmonology', email: 'rahul@hospital.com', password: 'doctor123' },
      { id: 6, name: 'Dr Priya Iyer', specialization: 'General Medicine', email: 'priya@hospital.com', password: 'doctor123' },
      { id: 7, name: 'Dr Vikram Singh', specialization: 'Dentist', email: 'vikram@hospital.com', password: 'doctor123' },
      { id: 8, name: 'Dr Ananya Bose', specialization: 'Ophthalmology', email: 'ananya@hospital.com', password: 'doctor123' },
      { id: 9, name: 'Dr Amit Khanna', specialization: 'Cardiology', email: 'amit@hospital.com', password: 'doctor123' },
      { id: 10, name: 'Dr Sneha Joshi', specialization: 'Dermatology', email: 'sneha@hospital.com', password: 'doctor123' },
    ];

    const mockAppointments = [
      {
        id: 1,
        patientId: 1,
        patientName: 'Rahul Sharma',
        doctorId: 1,
        doctorName: 'Dr Rajesh Sharma',
        department: 'Cardiology',
        date: '2024-03-15',
        time: '10:00 AM',
        priority: 'Emergency',
        status: 'pending',
        symptoms: 'chest pain'
      },
      {
        id: 2,
        patientId: 2,
        patientName: 'Amit Kumar',
        doctorId: 6,
        doctorName: 'Dr Priya Iyer',
        department: 'General Medicine',
        date: '2024-03-16',
        time: '2:00 PM',
        priority: 'Urgent',
        status: 'pending',
        symptoms: 'fever'
      }
    ];

    setPatients(mockPatients);
    setDoctors(mockDoctors);
    setAppointments(mockAppointments);
    
    // Load from localStorage if available
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (email, password, role) => {
    let userData = null;

    if (role === 'patient') {
      userData = patients.find(p => p.email === email && p.password === password);
      if (userData) {
        userData.role = 'patient';
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return true;
      }
    } else if (role === 'doctor') {
      userData = doctors.find(d => d.email === email && d.password === password);
      if (userData) {
        userData.role = 'doctor';
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return true;
      }
    } else if (role === 'admin') {
      if (email === 'admin@hospital.com' && password === 'admin123') {
        userData = { id: 0, name: 'Admin', email: 'admin@hospital.com', role: 'admin' };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return true;
      }
    }
    return false;
  };

  const handleRegister = (newPatientData) => {
    const newPatient = {
      id: patients.length + 1,
      ...newPatientData,
      role: 'patient'
    };
    setPatients([...patients, newPatient]);
    setUser(newPatient);
    localStorage.setItem('user', JSON.stringify(newPatient));
    return true;
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleSubmitQuery = (queryData) => {
    const newQuery = {
      id: queries.length + 1,
      ...queryData,
      createdAt: new Date().toISOString(),
      status: 'open'
    };
    setQueries([...queries, newQuery]);
    return newQuery;
  };

  const handleBookAppointment = (appointmentData) => {
    const newAppointment = {
      id: appointments.length + 1,
      ...appointmentData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setAppointments([...appointments, newAppointment]);
    return newAppointment;
  };

  const handleUpdateAppointment = (appointmentId, updates) => {
    setAppointments(appointments.map(apt =>
      apt.id === appointmentId ? { ...apt, ...updates } : apt
    ));
  };

  return (
    <Router>
      <div className="app">
        <Navbar user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onRegister={handleRegister} />} />
          <Route
            path="/patient-dashboard"
            element={user && user.role === 'patient' ? (
              <PatientDashboard
                user={user}
                patients={patients}
                doctors={doctors}
                appointments={appointments}
                queries={queries}
                onSubmitQuery={handleSubmitQuery}
                onBookAppointment={handleBookAppointment}
              />
            ) : (
              <Navigate to="/login" />
            )}
          />
          <Route
            path="/doctor-dashboard"
            element={user && user.role === 'doctor' ? (
              <DoctorDashboard
                user={user}
                appointments={appointments}
                onUpdateAppointment={handleUpdateAppointment}
              />
            ) : (
              <Navigate to="/login" />
            )}
          />
          <Route
            path="/admin-panel"
            element={user && user.role === 'admin' ? (
              <AdminPanel
                patients={patients}
                doctors={doctors}
                appointments={appointments}
                queries={queries}
              />
            ) : (
              <Navigate to="/login" />
            )}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
