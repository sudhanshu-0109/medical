# HealthCare+ Components Reference

Complete documentation of all React components in the healthcare platform.

---

## 📦 Component Overview

| Component | Purpose | Role Access | Location |
|-----------|---------|-------------|----------|
| Navbar | Navigation header | All | Global |
| Login | Authentication | All | Public |
| Register | Account creation | All | Public |
| PatientDashboard | Patient main interface | Patient | Protected |
| QueryForm | Health query submission | Patient | PatientDashboard |
| AppointmentForm | Appointment booking | Patient | PatientDashboard |
| AppointmentCard | Appointment display | Patient/Doctor | Multiple |
| DoctorDashboard | Doctor management | Doctor | Protected |
| AdminPanel | System administration | Admin | Protected |

---

## 🔧 Detailed Component Documentation

### 1. Navbar.jsx

**Purpose:** Top navigation bar visible on all pages

**Props:**
```javascript
{
  user: {              // Current logged-in user or null
    name: string,
    role: 'patient' | 'doctor' | 'admin',
    ...otherData
  },
  onLogout: function   // Logout callback
}
```

**Renders:**
- Brand logo with icon
- Home, Login, Register links (when not logged in)
- User name and role (when logged in)
- Logout button (when logged in)

**Styling:**
- Gradient background (primary color)
- Sticky position
- Responsive mobile menu

**States:** None (fully controlled by props)

**Example Usage:**
```jsx
<Navbar user={user} onLogout={handleLogout} />
```

---

### 2. Login.jsx

**Purpose:** User authentication with role selection

**Props:**
```javascript
{
  onLogin: function   // Called with (email, password, role)
                      // Should return boolean (success/failure)
}
```

**State:**
```javascript
{
  email: string,
  password: string,
  role: 'patient' | 'doctor' | 'admin',
  error: string
}
```

**Features:**
- Role selection with visual buttons
- Email and password input
- Form validation
- Error display
- Demo credentials helper
- Link to registration

**Flow:**
1. User selects role
2. Enters email and password
3. Submits form
4. onLogin called with credentials
5. If successful → Redirected to dashboard
6. If failed → Error message displayed

**Styling:**
- Centered card layout
- Animation on load
- Responsive design

---

### 3. Register.jsx

**Purpose:** New patient account creation

**Props:**
```javascript
{
  onRegister: function // Called with patient object
                       // Should return boolean
}
```

**State:**
```javascript
{
  formData: {
    name: string,
    age: string,
    gender: 'M' | 'F' | 'O',
    email: string,
    password: string,
    confirmPassword: string,
    symptoms: string
  },
  error: string
}
```

**Validation:**
- All required fields (*) filled
- Age is valid number
- Email format valid
- Passwords match
- Password length >= 6
- Clear error messages

**Features:**
- Grid layout for age/gender
- Gender dropdown
- Optional symptoms field
- Password confirmation
- Link to login page

**Submission:**
- Creates patient object
- Calls onRegister
- Redirects to dashboard
- Auto-logs in new user

---

### 4. PatientDashboard.jsx

**Purpose:** Main patient interface with all features

**Props:**
```javascript
{
  user: patientObject,           // Current patient
  patients: Array,               // All patients
  doctors: Array,                // All doctors
  appointments: Array,           // All appointments
  queries: Array,                // All queries
  onSubmitQuery: function,       // Callback to create query
  onBookAppointment: function    // Callback to book appointment
}
```

**State:**
```javascript
{
  activeTab: 'appointments' | 'book' | 'query' | 'history',
  successMessage: string
}
```

**Tabs:**

#### Tab 1: My Appointments
- Displays patient's appointments
- Sorted by priority
- Shows with AppointmentCard
- Empty state if none

#### Tab 2: Book Appointment
- Renders AppointmentForm
- Patient can schedule new appointment
- Gets feedback on submission

#### Tab 3: Submit Query
- Renders QueryForm
- Patient can submit health concerns
- Gets success confirmation

#### Tab 4: Query History
- Table of all patient's queries
- Shows symptoms, duration, urgency, status
- Sortable columns
- Empty state if none

**Features:**
- Profile card with patient info
- Tab navigation system
- Success messages with auto-hide
- Responsive grid layout
- Empty states with helpful messages

**Data Filtering:**
- Shows only this patient's appointments
- Shows only this patient's queries

---

### 5. QueryForm.jsx

**Purpose:** Health query submission with auto-suggestions

**Props:**
```javascript
{
  user: patientObject,      // Patient submitting query
  doctors: Array,           // All doctors (for suggestions)
  onSubmit: function        // Callback when form submitted
}
```

**State:**
```javascript
{
  formData: {
    symptoms: string,        // Primary symptom description
    duration: string,        // How long issue present
    urgency: 'Normal' | 'Urgent' | 'Emergency',
    additionalDetails: string // Optional extra info
  },
  suggestedDepartment: string,  // AI-suggested specialty
  suggestedDoctors: Array,      // Doctors in that specialty
  submitted: boolean            // Show success message
}
```

**Features:**
- Auto-filled patient information (disabled fields)
- Free-text symptom input
- Duration dropdown (6 options)
- Urgency level selector
- Additional details textarea
- Real-time department suggestion
- Shows matching doctors
- Success message on submit

**Symptom Processing:**
- When user types symptoms
- System calls `getSpecializationFromSymptoms()`
- Updates suggested department
- Filters doctors by specialization
- Shows in blue info box

**Duration Options:**
- 1 day
- 2-3 days
- 1 week
- 2 weeks
- 1 month
- More than 1 month

**Form Data on Submit:**
```javascript
{
  patientId: number,
  patientName: string,
  age: number,
  gender: string,
  symptoms: string,
  duration: string,
  urgency: string,
  suggestedDepartment: string,
  additionalDetails: string,
  contactNumber: string (email)
}
```

---

### 6. AppointmentForm.jsx

**Purpose:** Appointment booking with doctor matching

**Props:**
```javascript
{
  user: patientObject,      // Patient booking appointment
  doctors: Array,           // All doctors
  onSubmit: function        // Callback when booked
}
```

**State:**
```javascript
{
  formData: {
    symptoms: string,       // Why need appointment
    department: string,     // Medical department
    doctorId: string,       // Selected doctor ID
    date: string,           // Appointment date
    time: string,           // Appointment time
    priority: 'Normal' | 'Urgent' | 'Emergency'
  },
  suggestedDepartment: string,
  suggestedDoctors: Array,
  availableDoctors: Array,  // Doctors in selected dept
  submitted: boolean        // Show success message
}
```

**Features:**
- Symptom input with auto-suggestion
- Department selector (all specializations)
- Doctor dropdown (filters by department)
- Date picker (minimum: tomorrow)
- Time slot selector (13 slots: 9am-5pm)
- Priority selector with emergency warning
- Success message on booking

**Time Slots:**
```
Morning: 09:00, 09:30, 10:00, 10:30, 11:00, 11:30
Afternoon: 14:00, 14:30, 15:00, 15:30, 16:00, 16:30, 17:00
```

**Department Dropdown:**
- Auto-populated from all doctors
- Sorted alphabetically
- Shows only unique departments

**Doctor Dropdown:**
- Filters based on selected department
- Shows doctor name and specialization
- Disabled until department selected

**Date Validation:**
- Minimum date: Tomorrow
- HTML5 date input

**Priority Selection:**
- Normal: Standard appointment
- Urgent: Within 24-48 hours preferred
- Emergency: Immediate attention needed

**Form Data on Submit:**
```javascript
{
  patientId: number,
  patientName: string,
  doctorId: number,
  doctorName: string,
  department: string,
  symptoms: string,
  date: string (YYYY-MM-DD),
  time: string,
  priority: string,
  status: 'pending'
}
```

---

### 7. AppointmentCard.jsx

**Purpose:** Reusable appointment display component

**Props:**
```javascript
{
  appointment: {             // Appointment data
    id: number,
    patientId: number,
    patientName: string,
    doctorId: number,
    doctorName: string,
    department: string,
    date: string,
    time: string,
    priority: string,
    status: string,
    symptoms: string,
    ...other
  },
  isDoctorView: boolean,    // Toggle for doctor-specific UI
  onAccept: function,       // Called with appointmentId
  onReject: function,       // Called with appointmentId
  onReschedule: function    // Called with appointmentId
}
```

**State:** None (fully controlled by props)

**Renders:**
- Header with patient/doctor name
- Priority badge (color-coded)
- Details grid (date, time, department, status)
- Symptoms section
- Action buttons (if isDoctorView)

**Styling:**
- Border-left color matches priority
- Background tint matches priority
- Hover effect on card
- Responsive details grid

**Doctor-Specific Features:**
- Accept button → Changes status to 'accepted'
- Reject button → Prompts for reason
- Reschedule button → Prompts for new date/time

**Patient View:**
- No action buttons
- Read-only display
- Shows appointment details

**Priority Colors:**
- Emergency (🔴) → Red border, red tint
- Urgent (🟡) → Orange border, orange tint
- Normal (🟢) → Green border, green tint

---

### 8. DoctorDashboard.jsx

**Purpose:** Doctor appointment management interface

**Props:**
```javascript
{
  user: doctorObject,           // Current doctor
  appointments: Array,          // All system appointments
  onUpdateAppointment: function // Update appointment status/details
}
```

**State:**
```javascript
{
  activeTab: 'emergency' | 'urgent' | 'normal' | 'all',
  updateMessage: string         // Success message
}
```

**Features:**
- Statistics cards (Emergency, Urgent, Normal, Total)
- Tab navigation (organized by priority)
- Appointment cards with actions
- Table view for all appointments
- Auto-sorted by priority

**Tabs:**

#### Emergency Tab
- 🔴 Red-highlighted cases
- Require immediate attention
- Listed first
- Action buttons for each

#### Urgent Tab
- 🟡 Orange-highlighted cases
- Should be addressed soon
- Second priority
- Full action buttons

#### Normal Tab
- 🟢 Green cases
- Regular appointments
- Standard priority
- All features available

#### All Appointments Tab
- Table view of all appointments
- Sortable columns
- Shows patient, date, time, priority, status, symptoms
- Comprehensive view

**Statistics Cards:**
- Count of Emergency cases
- Count of Urgent cases
- Count of Normal cases
- Total appointments
- Color-coded numbers

**Appointment Actions:**
1. **Accept Button**
   - Changes status to 'accepted'
   - Shows success message
   - Auto-hides after 2 seconds

2. **Reschedule Button**
   - Prompts for new date
   - Prompts for new time
   - Updates appointment
   - Changes status to 'rescheduled'

3. **Reject Button**
   - Prompts for rejection reason
   - Stores reason in data
   - Changes status to 'rejected'
   - Shows confirmation

**Filtering Logic:**
- Only shows appointments where doctorId matches user.id
- Separates by priority
- Sorts by priority automatically

**Responsive:**
- Grid layout on desktop
- Stacked on mobile
- Table scrollable on small screens

---

### 9. AdminPanel.jsx

**Purpose:** System administration and monitoring

**Props:**
```javascript
{
  patients: Array,              // All patients
  doctors: Array,               // All doctors
  appointments: Array,          // All appointments
  queries: Array                // All queries
}
```

**State:**
```javascript
{
  activeTab: 'patients' | 'doctors' | 'appointments' | 'queries' | 'emergency'
}
```

**Statistics Cards:**
- 👥 Total Patients
- 👨‍⚕️ Total Doctors
- 📅 Total Appointments
- 🔴 Emergency Cases

**Tabs:**

#### Patients Tab
- Table of all 20 patients
- Columns: Name, Age, Gender, Email, Symptoms
- Shows all patient records
- No editing (view only)

#### Doctors Tab
- Table of all 10 doctors
- Columns: Name, Specialization, Email, Appointments (count)
- Shows workload per doctor
- Appointment count for each

#### Appointments Tab
- Complete appointment database
- Columns: Patient, Doctor, Date, Time, Department, Priority, Status
- Sorted by priority
- Shows all appointments

#### Queries Tab
- All submitted health queries
- Columns: Patient, Symptoms, Duration, Department, Urgency, Status
- Tracks all inquiries
- Shows suggested department

#### Emergency Tab
- Combined emergency view
- Two sections:
  1. Emergency Appointments (red-highlighted)
  2. Emergency Queries (red-highlighted)
- Immediate attention items
- All details visible

**Features:**
- System-wide statistics
- Real-time data display
- Color-coded priority/urgency
- Status badges
- Emergency highlighting
- Print-friendly tables
- Responsive design

**Color Coding:**
- Emergency: 🔴 Red
- Urgent: 🟡 Orange
- Normal: 🟢 Green

**Access Control:**
- Only accessible to admin@hospital.com
- Protected route
- Role-based access in App.jsx

---

## 🔗 Component Props Flow

```
App (State Manager)
├── Navbar (user, onLogout)
├── Login (onLogin)
├── Register (onRegister)
├── PatientDashboard (user, patients, doctors, appointments, queries, onSubmit*, onBook*)
│   ├── QueryForm (user, doctors, onSubmit)
│   ├── AppointmentForm (user, doctors, onSubmit)
│   └── AppointmentCard (appointment, isDoctorView)
├── DoctorDashboard (user, appointments, onUpdateAppointment)
│   └── AppointmentCard (appointment, isDoctorView, onAccept, onReject, onReschedule)
└── AdminPanel (patients, doctors, appointments, queries)
```

---

## 📊 Data Flow

### Query Submission Flow
```
QueryForm.onSubmit()
    ↓
PatientDashboard.handleQuerySubmit()
    ↓
App.handleSubmitQuery()
    ↓
queries.push(newQuery)
    ↓
Success message displayed
    ↓
Query appears in history
```

### Appointment Booking Flow
```
AppointmentForm.onSubmit()
    ↓
PatientDashboard.handleAppointmentSubmit()
    ↓
App.handleBookAppointment()
    ↓
appointments.push(newAppointment)
    ↓
Success message displayed
    ↓
DoctorDashboard gets updated data
    ↓
Doctor can accept/reject/reschedule
```

### Doctor Action Flow
```
AppointmentCard.onAccept/Reject/Reschedule()
    ↓
DoctorDashboard callback invoked
    ↓
App.handleUpdateAppointment()
    ↓
appointments.find() and update status
    ↓
UI re-renders with new status
    ↓
Success message shown
```

---

## 🎨 Component Styling Patterns

### Card Components
```jsx
<div className="card">
  <div className="card-header">
    <h3 className="card-title">Title</h3>
    <p className="card-subtitle">Subtitle</p>
  </div>
  {/* Content */}
</div>
```

### Form Groups
```jsx
<div className="form-group">
  <label htmlFor="field">Label</label>
  <input id="field" type="text" />
</div>

<div className="form-group grid-2">
  {/* Two column layout */}
</div>

<div className="form-group grid-3">
  {/* Three column layout */}
</div>
```

### Tab Navigation
```jsx
<div className="tabs">
  <button className="tab-button active">Tab 1</button>
  <button className="tab-button">Tab 2</button>
</div>

<div className="tab-content">
  {/* Content */}
</div>
```

### Badges
```jsx
<span className="priority-badge priority-emergency">Emergency</span>
<span className="status-badge status-pending">Pending</span>
```

---

## 🔄 State Management Pattern

All state managed in App.jsx:
- `user` - Current session
- `patients` - Patient records
- `doctors` - Doctor records
- `appointments` - All appointments
- `queries` - All queries

Child components are stateless where possible, using:
- Form local state (email, password, etc.)
- UI state (active tab, success message)
- Callbacks to parent for data modifications

---

## ✅ Best Practices Used

1. **Functional Components** - All components use hooks
2. **Props Validation** - Clear prop types in JSDoc
3. **Separation of Concerns** - Each component has single responsibility
4. **DRY Principle** - AppointmentCard reused, utils functions
5. **Accessibility** - Proper labels, semantic HTML
6. **Responsive Design** - Mobile-first approach
7. **Error Handling** - Form validation, error messages
8. **Performance** - Minimal re-renders, proper key usage
9. **Code Organization** - Logical folder structure
10. **Documentation** - Comments and this guide

---

## 🚀 Adding New Components

### Template:
```jsx
import React, { useState } from 'react';

function NewComponent({ prop1, prop2, onCallback }) {
  const [state, setState] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic
    onCallback(data);
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Title</h3>
      </div>
      {/* JSX */}
    </div>
  );
}

export default NewComponent;
```

### Steps:
1. Create file in `src/components/`
2. Export from component file
3. Import in App.jsx
4. Add to JSX tree
5. Add styles to App.css
6. Test with sample data

---

This reference covers all components with examples, props, state, features, and usage patterns for the complete HealthCare+ application.
