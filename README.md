# HealthCare+ Patient Query and Appointment Interface

A complete React-based healthcare platform where patients can submit health queries, book appointments, and doctors can manage their schedules. The system includes role-based authentication for patients, doctors, and administrators.

## 🏥 Features

### Patient Features
- **User Registration & Login** - Create account with health information
- **Health Query Submission** - Submit health concerns with auto-generated doctor suggestions
- **Appointment Booking** - Schedule appointments with doctors based on symptoms
- **Query Tracking** - View history of submitted health queries
- **Appointment Management** - Track appointment status and details
- **Doctor Recommendations** - AI-based specialization suggestions based on symptoms

### Doctor Features
- **Dashboard** - View all appointments organized by priority
- **Appointment Management** - Accept, reject, or reschedule appointments
- **Priority Sorting** - Emergency cases prioritized with visual indicators
- **Patient Information** - View patient symptoms and medical details
- **Department Specialization** - Specialized view for their department

### Admin Features
- **System Management** - Monitor all patients, doctors, and appointments
- **Emergency Tracking** - Quick access to emergency cases
- **Analytics** - View system-wide statistics and reports
- **User Management** - Manage patients and doctors
- **Query Monitoring** - Track health queries across system

## 📋 Project Structure

```
healthcare-platform/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── PatientDashboard.jsx
│   │   ├── QueryForm.jsx
│   │   ├── AppointmentForm.jsx
│   │   ├── AppointmentCard.jsx
│   │   ├── DoctorDashboard.jsx
│   │   └── AdminPanel.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── utils.js
│   └── index.jsx
├── public/
│   └── index.html
├── package.json
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
```bash
cd healthcare-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

The application will open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## 🔑 Demo Credentials

### Patient Login
- **Email:** rahul@patient.com
- **Password:** patient123

### Doctor Login
- **Email:** rajesh@hospital.com
- **Password:** doctor123

### Admin Login
- **Email:** admin@hospital.com
- **Password:** admin123

## 👥 Mock Data

### Patient Database (20 Patients)
All patients use password: `patient123`

| Name | Email | Symptoms |
|------|-------|----------|
| Rahul Sharma | rahul@patient.com | chest pain |
| Amit Kumar | amit@patient.com | fever |
| Priya Singh | priya@patient.com | skin rash |
| Neha Patel | neha@patient.com | joint pain |
| Rohit Gupta | rohit@patient.com | migraine |
| Anjali Verma | anjali@patient.com | tooth pain |
| Vikram Shah | vikram@patient.com | cough |
| Karan Malhotra | karan@patient.com | breathing issue |
| Megha Kapoor | megha@patient.com | acne |
| Sanjay Reddy | sanjay@patient.com | bone fracture pain |
| Pooja Iyer | pooja@patient.com | blurred vision |
| Rakesh Mishra | rakesh@patient.com | eye irritation |
| Sneha Agarwal | sneha@patient.com | headache |
| Ankit Jain | ankit@patient.com | heart pain |
| Divya Nair | divya@patient.com | gum pain |
| Tarun Bansal | tarun@patient.com | severe cough |
| Shweta Chatterjee | shweta@patient.com | skin allergy |
| Manoj Yadav | manoj@patient.com | knee pain |
| Nisha Khanna | nisha@patient.com | fever and weakness |
| Abhishek Soni | abhishek@patient.com | migraine attacks |

### Doctor Database (10 Doctors)
All doctors use password: `doctor123`

| Name | Specialization | Email |
|------|----------------|-------|
| Dr Rajesh Sharma | Cardiology | rajesh@hospital.com |
| Dr Meera Kapoor | Dermatology | meera@hospital.com |
| Dr Arjun Patel | Orthopedics | arjun@hospital.com |
| Dr Kavita Nair | Neurology | kavita@hospital.com |
| Dr Rahul Verma | Pulmonology | rahul@hospital.com |
| Dr Priya Iyer | General Medicine | priya@hospital.com |
| Dr Vikram Singh | Dentist | vikram@hospital.com |
| Dr Ananya Bose | Ophthalmology | ananya@hospital.com |
| Dr Amit Khanna | Cardiology | amit@hospital.com |
| Dr Sneha Joshi | Dermatology | sneha@hospital.com |

## 🏥 Symptom to Specialization Mapping

The system automatically suggests appropriate doctors based on entered symptoms:

- **Chest/Heart Pain** → Cardiology
- **Fever** → General Medicine
- **Cough/Breathing Issues** → Pulmonology
- **Joint/Bone Pain** → Orthopedics
- **Skin Issues (Rash, Acne)** → Dermatology
- **Tooth/Gum Pain** → Dentist
- **Headache/Migraine** → Neurology
- **Eye Issues** → Ophthalmology

## 🎨 Design Features

- **Responsive Design** - Mobile, tablet, and desktop compatible
- **Healthcare Aesthetic** - Professional blue color scheme with clean UI
- **Priority Indicators** - Color-coded appointment priorities:
  - 🔴 Red for Emergency
  - 🟡 Orange for Urgent
  - 🟢 Green for Normal
- **Intuitive Navigation** - Tab-based interface for easy navigation
- **Form Validation** - Real-time input validation

## 🔐 Authentication & Authorization

The application uses role-based access control:

- **Patient Role**: Access to personal dashboard, query submission, appointment booking
- **Doctor Role**: Access to appointment management and patient information
- **Admin Role**: Full system access with monitoring and analytics

## 📱 Key Pages

### Login Page
- Role selection (Patient/Doctor/Admin)
- Email and password authentication
- Demo credentials display
- Link to registration

### Registration Page
- New patient account creation
- Fields: Name, Age, Gender, Email, Password, Symptoms
- Email validation and password confirmation

### Patient Dashboard
- Profile information
- Appointment management
- Query submission with auto-suggestions
- Query history tracking
- Doctor recommendations

### Doctor Dashboard
- Appointment list by priority
- Accept/Reject/Reschedule functionality
- Emergency case highlighting
- Patient symptom details
- Statistics by priority level

### Admin Panel
- System statistics and analytics
- View all patients, doctors, appointments
- Emergency case monitoring
- User management
- Query tracking

## 🔄 Data Flow

1. **Patient Registration** → Stored in mock patient database
2. **Query Submission** → Analyzed for department suggestion → Assigned to appropriate doctor
3. **Appointment Booking** → Created with doctor, date, time, priority
4. **Doctor Review** → Accept/Reject/Reschedule appointment
5. **Admin Monitoring** → Track all activities, especially emergencies

## 🛠 Technology Stack

- **React 18** - UI Library
- **React Router v6** - Client-side routing
- **CSS3** - Styling with custom design system
- **JavaScript ES6+** - Modern JavaScript
- **localStorage** - Client-side data persistence

## 📊 State Management

- React hooks (useState, useEffect)
- Props drilling for data flow
- localStorage for session persistence
- Mock data arrays for database simulation

## ✨ Features Implementation

### Auto Doctor Suggestion
Symptoms are parsed and matched to medical specializations using keyword matching. When patients enter symptoms, the system suggests:
- Appropriate medical department
- Available doctors in that department
- Option to override suggestion

### Priority-Based Sorting
Appointments are automatically sorted by urgency:
1. Emergency (Red) - Highest priority
2. Urgent (Orange) - Medium priority
3. Normal (Green) - Standard priority

### Emergency Case Highlighting
- Red badges for emergency appointments
- Special highlighting in doctor and admin dashboards
- Immediate visibility in admin emergency section

## 🎯 Usage Examples

### Creating a Patient Account
1. Click "Register"
2. Fill in personal details
3. Enter symptoms (optional)
4. Create password
5. Click "Create Account"

### Booking an Appointment
1. Login as patient
2. Go to "Book Appointment" tab
3. Describe symptoms
4. Select suggested doctor/department
5. Choose date and time
6. Set priority level
7. Click "Book Appointment"

### Managing Appointments (Doctor)
1. Login as doctor
2. View appointments by priority
3. Accept/Reject/Reschedule
4. View patient symptoms and details

### System Monitoring (Admin)
1. Login as admin
2. View system statistics
3. Monitor emergency cases
4. Track appointments and queries
5. Analyze patient and doctor data

## 🚀 Future Enhancements

- Backend API integration
- Database persistence
- Email notifications
- Video consultation feature
- Prescription management
- Payment integration
- Telemedicine support
- Multi-language support
- Dark mode
- Real-time notifications

## 📝 Notes

- All data is stored in-memory (lost on page refresh unless saved to localStorage)
- No actual email or SMS functionality
- Password security is for demo purposes only
- Mock data initializes on app start

## 🤝 Contributing

This is a complete frontend template. Feel free to customize:
- Add more patients/doctors
- Modify color scheme
- Extend features
- Integrate with real backend

## 📄 License

Free to use for educational and commercial purposes.

## 📞 Support

For questions or issues, refer to the component files and inline documentation.

---

**HealthCare+ v1.0.0** - Healthcare Portal Platform
Built with React, React Router, and modern CSS
