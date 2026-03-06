import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import AdminPanel from './components/AdminPanel';
import {
    apiCreateAppointment,
    apiCreateQuery,
    apiCreateDoctor,
    apiListAppointments,
    apiListDoctors,
    apiListQueries,
    apiUpdateAppointment,
} from './api';
import './App.css';

// ── Mock seed data ────────────────────────────────────────────
const MOCK_PATIENTS = [
    { id: 1, name: 'Rahul Sharma', email: 'rahul@patient.com', password: 'patient123', age: 35, gender: 'M', symptoms: 'Chest Pain' },
    { id: 2, name: 'Amit Kumar', email: 'amit@patient.com', password: 'patient123', age: 28, gender: 'M', symptoms: 'High Fever' },
    { id: 3, name: 'Priya Singh', email: 'priya@patient.com', password: 'patient123', age: 31, gender: 'F', symptoms: 'Skin Rash' },
    { id: 4, name: 'Neha Patel', email: 'neha@patient.com', password: 'patient123', age: 42, gender: 'F', symptoms: 'Joint Pain' },
    { id: 5, name: 'Rohit Gupta', email: 'rohit@patient.com', password: 'patient123', age: 38, gender: 'M', symptoms: 'Migraine' },
    { id: 6, name: 'Anjali Verma', email: 'anjali@patient.com', password: 'patient123', age: 26, gender: 'F', symptoms: 'Toothache' },
    { id: 7, name: 'Vikram Shah', email: 'vikram@patient.com', password: 'patient123', age: 45, gender: 'M', symptoms: 'Chronic Cough' },
    { id: 8, name: 'Karan Malhotra', email: 'karan@patient.com', password: 'patient123', age: 33, gender: 'M', symptoms: 'Breathlessness' },
    { id: 9, name: 'Megha Kapoor', email: 'megha@patient.com', password: 'patient123', age: 29, gender: 'F', symptoms: 'Acne / Pimples' },
    { id: 10, name: 'Sanjay Reddy', email: 'sanjay@patient.com', password: 'patient123', age: 50, gender: 'M', symptoms: 'Knee Pain' },
    { id: 11, name: 'Pooja Iyer', email: 'pooja@patient.com', password: 'patient123', age: 34, gender: 'F', symptoms: 'Blurred Vision' },
    { id: 12, name: 'Rakesh Mishra', email: 'rakesh@patient.com', password: 'patient123', age: 41, gender: 'M', symptoms: 'Red Eye' },
    { id: 13, name: 'Sneha Agarwal', email: 'sneha@patient.com', password: 'patient123', age: 27, gender: 'F', symptoms: 'Severe Headache' },
    { id: 14, name: 'Ankit Jain', email: 'ankit@patient.com', password: 'patient123', age: 36, gender: 'M', symptoms: 'Heart Palpitations' },
    { id: 15, name: 'Divya Nair', email: 'divya@patient.com', password: 'patient123', age: 44, gender: 'F', symptoms: 'Bleeding Gums' },
    { id: 16, name: 'Tarun Bansal', email: 'tarun@patient.com', password: 'patient123', age: 32, gender: 'M', symptoms: 'Chest Congestion' },
    { id: 17, name: 'Shweta Chatterjee', email: 'shweta@patient.com', password: 'patient123', age: 30, gender: 'F', symptoms: 'Itching / Allergies' },
    { id: 18, name: 'Manoj Yadav', email: 'manoj@patient.com', password: 'patient123', age: 47, gender: 'M', symptoms: 'Back Pain' },
    { id: 19, name: 'Nisha Khanna', email: 'nisha@patient.com', password: 'patient123', age: 25, gender: 'F', symptoms: 'Typhoid Fever' },
    { id: 20, name: 'Abhishek Soni', email: 'abhishek@patient.com', password: 'patient123', age: 39, gender: 'M', symptoms: 'Migraine' },
];

const MOCK_DOCTORS = [
    { id: 1, name: 'Dr. Rajesh Sharma', specialization: 'Cardiology', email: 'rajesh@hospital.com', password: 'doctor123', experience: '15 yrs', rating: 4.9 },
    { id: 2, name: 'Dr. Meera Kapoor', specialization: 'Dermatology', email: 'meera@hospital.com', password: 'doctor123', experience: '12 yrs', rating: 4.8 },
    { id: 3, name: 'Dr. Arjun Patel', specialization: 'Orthopedics', email: 'arjun@hospital.com', password: 'doctor123', experience: '18 yrs', rating: 4.7 },
    { id: 4, name: 'Dr. Kavita Nair', specialization: 'Neurology', email: 'kavita@hospital.com', password: 'doctor123', experience: '14 yrs', rating: 4.9 },
    { id: 5, name: 'Dr. Rahul Verma', specialization: 'Pulmonology', email: 'rahul@hospital.com', password: 'doctor123', experience: '10 yrs', rating: 4.6 },
    { id: 6, name: 'Dr. Priya Iyer', specialization: 'General Medicine', email: 'priya@hospital.com', password: 'doctor123', experience: '8 yrs', rating: 4.8 },
    { id: 7, name: 'Dr. Vikram Singh', specialization: 'Dentist', email: 'vikram@hospital.com', password: 'doctor123', experience: '11 yrs', rating: 4.7 },
    { id: 8, name: 'Dr. Ananya Bose', specialization: 'Ophthalmology', email: 'ananya@hospital.com', password: 'doctor123', experience: '9 yrs', rating: 4.8 },
    { id: 9, name: 'Dr. Amit Khanna', specialization: 'Cardiology', email: 'amit@hospital.com', password: 'doctor123', experience: '16 yrs', rating: 4.9 },
    { id: 10, name: 'Dr. Sneha Joshi', specialization: 'Dermatology', email: 'sneha@hospital.com', password: 'doctor123', experience: '7 yrs', rating: 4.6 },
    { id: 11, name: 'Dr. Sunita Rao', specialization: 'Gynaecology', email: 'sunita@hospital.com', password: 'doctor123', experience: '20 yrs', rating: 4.9 },
    { id: 12, name: 'Dr. Kiran Desai', specialization: 'Gastroenterology', email: 'kiran@hospital.com', password: 'doctor123', experience: '13 yrs', rating: 4.7 },
    { id: 13, name: 'Dr. Sunil Mehta', specialization: 'Endocrinology', email: 'sunil@hospital.com', password: 'doctor123', experience: '17 yrs', rating: 4.8 },
    { id: 14, name: 'Dr. Rekha Pillai', specialization: 'Nephrology', email: 'rekha@hospital.com', password: 'doctor123', experience: '11 yrs', rating: 4.7 },
];

const MOCK_APPOINTMENTS = [
    {
        id: 1, queueNumber: 1,
        patientId: 1, patientName: 'Rahul Sharma',
        doctorId: 1, doctorName: 'Dr. Rajesh Sharma',
        department: 'Cardiology', date: '2026-03-10', time: '10:00 AM',
        priority: 'Emergency', status: 'pending', symptoms: 'Chest Pain',
        createdAt: new Date('2026-03-06').toISOString()
    },
    {
        id: 2, queueNumber: 2,
        patientId: 2, patientName: 'Amit Kumar',
        doctorId: 6, doctorName: 'Dr. Priya Iyer',
        department: 'General Medicine', date: '2026-03-11', time: '02:00 PM',
        priority: 'Urgent', status: 'pending', symptoms: 'High Fever',
        createdAt: new Date('2026-03-06').toISOString()
    },
    {
        id: 3, queueNumber: 3,
        patientId: 3, patientName: 'Priya Singh',
        doctorId: 2, doctorName: 'Dr. Meera Kapoor',
        department: 'Dermatology', date: '2026-03-12', time: '11:00 AM',
        priority: 'Normal', status: 'accepted', symptoms: 'Skin Rash',
        createdAt: new Date('2026-03-06').toISOString()
    },
];

// ── localStorage helpers ──────────────────────────────────────
const LS_KEYS = {
    USER: 'hc_user',
    PATIENTS: 'hc_patients',
};

const loadFromLS = (key, fallback) => {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
};

const saveToLS = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
};

function App() {
    const [user, setUser] = useState(null);
    const [patients, setPatients] = useState(MOCK_PATIENTS);
    const [doctors, setDoctors] = useState(MOCK_DOCTORS);
    const [appointments, setAppointments] = useState([]);
    const [queries, setQueries] = useState([]);
    const [theme, setTheme] = useState(() => {
        if (typeof window === 'undefined') return 'light';
        const saved = localStorage.getItem('hc_theme');
        if (saved === 'dark' || saved === 'light') return saved;
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
    });

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.documentElement.setAttribute('data-theme', theme);
        }
        localStorage.setItem('hc_theme', theme);
    }, [theme]);

    // ── Boot: load saved data ──────────────────────────────────
    useEffect(() => {
        const savedUser = loadFromLS(LS_KEYS.USER, null);
        const savedPats = loadFromLS(LS_KEYS.PATIENTS, MOCK_PATIENTS);

        if (savedUser) setUser(savedUser);
        setPatients(savedPats);

        // Load backend data (fallback to mock if backend is not running)
        (async () => {
            try {
                const [docs, apts, qrs] = await Promise.all([
                    apiListDoctors(),
                    apiListAppointments(),
                    apiListQueries(),
                ]);
                if (Array.isArray(docs) && docs.length) setDoctors(docs);
                setAppointments(Array.isArray(apts) ? apts : []);
                setQueries(Array.isArray(qrs) ? qrs : []);
            } catch {
                // Backend not available: keep UI functional with seeded mock appointments.
                setAppointments(MOCK_APPOINTMENTS);
                setQueries([]);
            }
        })();
    }, []);

    // ── Persist local-only data ───────────────────────────────
    useEffect(() => { saveToLS(LS_KEYS.PATIENTS, patients); }, [patients]);

    // ── Auth ──────────────────────────────────────────────────
    const handleLogin = (email, password, role) => {
        let userData = null;
        if (role === 'patient') {
            userData = patients.find(p => p.email === email && p.password === password);
            if (userData) userData = { ...userData, role: 'patient' };
        } else if (role === 'doctor') {
            userData = doctors.find(d => d.email === email && d.password === password);
            if (userData) userData = { ...userData, role: 'doctor' };
        } else if (role === 'admin') {
            if (email === 'admin@hospital.com' && password === 'admin123') {
                userData = { id: 0, name: 'Admin', email: 'admin@hospital.com', role: 'admin' };
            }
        }
        if (userData) {
            setUser(userData);
            saveToLS(LS_KEYS.USER, userData);
            return true;
        }
        return false;
    };

    const handleRegister = (newPatientData) => {
        const newPatient = {
            id: patients.length + 1,
            ...newPatientData,
            role: 'patient'
        };
        const updated = [...patients, newPatient];
        setPatients(updated);
        setUser(newPatient);
        saveToLS(LS_KEYS.USER, newPatient);
        saveToLS(LS_KEYS.PATIENTS, updated);
        return true;
    };

    const handleRegisterDoctor = async (newDoctorData) => {
        const created = await apiCreateDoctor(newDoctorData);
        setDoctors(prev => [...prev, created]);
        // Allow immediate login with these credentials
        const doctorUser = { ...created, role: 'doctor' };
        setUser(doctorUser);
        saveToLS(LS_KEYS.USER, doctorUser);
        return true;
    };

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem(LS_KEYS.USER);
    };

    // ── Data mutations ─────────────────────────────────────────
    const handleSubmitQuery = async (queryData) => {
        const created = await apiCreateQuery(queryData);
        setQueries(prev => [created, ...prev]);
        return created;
    };

    const handleBookAppointment = async (appointmentData) => {
        const created = await apiCreateAppointment(appointmentData);
        setAppointments(prev => [created, ...prev]);
        return created;
    };

    const handleUpdateAppointment = async (appointmentId, updates) => {
        const updated = await apiUpdateAppointment(appointmentId, updates);
        setAppointments(prev => prev.map(a => a.id === appointmentId ? updated : a));
        return updated;
    };

    // ── Routing ───────────────────────────────────────────────
    return (
        <Router>
            <div className={`app ${theme === 'dark' ? 'theme-dark' : 'theme-light'}`}>
                <Navbar
                    user={user}
                    onLogout={handleLogout}
                    appointments={appointments}
                    theme={theme}
                    onToggleTheme={() => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))}
                />
                <Routes>
                    <Route path="/" element={<Navigate to="/login" />} />
                    <Route path="/login" element={<Login onLogin={handleLogin} />} />
                    <Route
                        path="/register"
                        element={
                            <Register
                                onRegisterPatient={handleRegister}
                                onRegisterDoctor={handleRegisterDoctor}
                            />
                        }
                    />

                    <Route path="/patient-dashboard" element={
                        user?.role === 'patient'
                            ? <PatientDashboard user={user} patients={patients} doctors={doctors}
                                appointments={appointments} queries={queries}
                                onSubmitQuery={handleSubmitQuery} onBookAppointment={handleBookAppointment} />
                            : <Navigate to="/login" />
                    } />

                    <Route path="/doctor-dashboard" element={
                        user?.role === 'doctor'
                            ? <DoctorDashboard user={user} appointments={appointments}
                                onUpdateAppointment={handleUpdateAppointment} />
                            : <Navigate to="/login" />
                    } />

                    <Route path="/admin-panel" element={
                        user?.role === 'admin'
                            ? <AdminPanel patients={patients} doctors={doctors}
                                appointments={appointments} queries={queries} />
                            : <Navigate to="/login" />
                    } />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
