# HealthCare+ Project File Structure

## Complete Directory Organization

```
healthcare-platform/
│
├── public/
│   └── index.html                 # Main HTML file
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Navigation bar component
│   │   ├── Login.jsx              # Login page with role selection
│   │   ├── Register.jsx           # Patient registration form
│   │   ├── PatientDashboard.jsx   # Patient main dashboard
│   │   ├── QueryForm.jsx          # Health query submission form
│   │   ├── AppointmentForm.jsx    # Appointment booking form
│   │   ├── AppointmentCard.jsx    # Reusable appointment card
│   │   ├── DoctorDashboard.jsx    # Doctor appointment management
│   │   └── AdminPanel.jsx         # Admin system management
│   │
│   ├── App.jsx                    # Main application component
│   ├── App.css                    # Global styles and design system
│   ├── utils.js                   # Utility functions and helpers
│   └── index.jsx                  # React entry point
│
├── package.json                   # Dependencies and scripts
├── README.md                       # Complete documentation
└── FILE_STRUCTURE.md             # This file

```

## File Descriptions

### Public Files

#### `public/index.html`
- Main HTML entry point
- Contains root div for React rendering
- Meta tags and title
- Basic styling reset

### Source Files

#### `src/App.jsx`
**Purpose:** Main application component and logic hub
**Responsibilities:**
- React Router setup and configuration
- State management for users, patients, doctors, appointments, queries
- Mock data initialization (20 patients, 10 doctors)
- Authentication logic (login, register, logout)
- Data handling functions (submit query, book appointment, update appointments)

**Key States:**
- `user` - Currently logged-in user
- `patients` - Array of all patient records
- `doctors` - Array of all doctor records
- `appointments` - Array of all appointments
- `queries` - Array of all health queries

**Key Functions:**
- `handleLogin()` - Authenticate user by role
- `handleRegister()` - Create new patient account
- `handleLogout()` - Clear session
- `handleSubmitQuery()` - Store health query
- `handleBookAppointment()` - Create appointment
- `handleUpdateAppointment()` - Update appointment status

#### `src/App.css`
**Purpose:** Complete design system and styling
**Contains:**
- CSS variables for colors, shadows, spacing
- Component-specific styles for all elements
- Responsive design breakpoints (mobile, tablet, desktop)
- Animation keyframes
- Color scheme (primary blue, secondary green, accent red/orange)

**Key Style Classes:**
- `.navbar` - Top navigation bar
- `.container` - Page container
- `.card` - Card components
- `.form-group` - Form styling
- `.btn` - Button styles
- `.appointment-card` - Appointment display
- `.dashboard-*` - Dashboard layouts
- `.table` - Table styling
- `.alert` - Alert messages
- `.tabs` - Tab navigation

#### `src/utils.js`
**Purpose:** Utility functions for common operations
**Functions:**
- `getSpecializationFromSymptoms()` - Maps symptoms to medical departments
- `getDoctorsBySpecialization()` - Filters doctors by specialty
- `getUrgencyColor()` - Returns color for priority level
- `getUrgencyIcon()` - Returns emoji icon for priority
- `sortAppointmentsByPriority()` - Sorts appointments by urgency
- `formatDate()` - Formats date for display
- `formatTime()` - Formats time for display

**Symptom Mapping:**
Maps 30+ symptom keywords to 8 specializations:
- Cardiology, Dermatology, Orthopedics, Neurology, Pulmonology
- General Medicine, Dentistry, Ophthalmology

### Component Files

#### `src/components/Navbar.jsx`
**Purpose:** Navigation and user info display
**Props:**
- `user` - Current logged-in user
- `onLogout` - Logout callback

**Features:**
- Brand logo and name
- Navigation links
- User profile display
- Logout button
- Responsive mobile menu

#### `src/components/Login.jsx`
**Purpose:** Authentication and role selection
**Features:**
- Role selector (Patient/Doctor/Admin)
- Email and password fields
- Form validation
- Error messages
- Demo credentials display
- Link to registration

**Roles:**
- Patient: redirect to PatientDashboard
- Doctor: redirect to DoctorDashboard
- Admin: redirect to AdminPanel

#### `src/components/Register.jsx`
**Purpose:** New patient account creation
**Fields:**
- Full name (required)
- Age (required)
- Gender (required)
- Email (required)
- Password (required, min 6 chars)
- Confirm password (required)
- Symptoms (optional)

**Validation:**
- All required fields
- Password confirmation match
- Minimum password length

#### `src/components/PatientDashboard.jsx`
**Purpose:** Main patient interface
**Tabs:**
1. My Appointments - View scheduled appointments
2. Book Appointment - Create new appointment
3. Submit Query - Submit health concerns
4. Query History - View past queries

**Features:**
- Profile display with patient info
- Appointment status tracking
- Query submission and history
- Success messages
- Appointment cards with details

#### `src/components/QueryForm.jsx`
**Purpose:** Health query submission
**Fields:**
- Patient name (auto-filled)
- Age (auto-filled)
- Gender (auto-filled)
- Email/Contact (auto-filled)
- Symptoms (free text, required)
- Duration (dropdown)
- Urgency level (dropdown)
- Additional details (optional)

**Special Features:**
- Real-time department suggestion based on symptoms
- Shows suggested doctors in the department
- Displays urgency indicators

#### `src/components/AppointmentForm.jsx`
**Purpose:** Appointment booking
**Fields:**
- Symptoms (auto-suggests department)
- Department (auto-filled or manual select)
- Doctor selection
- Date picker (min: tomorrow)
- Time slot selector
- Priority level

**Features:**
- Auto-completion for department/doctor
- Pre-suggested doctors based on symptoms
- Date and time validation
- Priority selection with warnings

#### `src/components/AppointmentCard.jsx`
**Purpose:** Reusable appointment display
**Props:**
- `appointment` - Appointment data
- `isDoctorView` - Toggle for doctor-specific features
- `onAccept` - Accept callback
- `onReject` - Reject callback
- `onReschedule` - Reschedule callback

**Display Elements:**
- Patient/Doctor name
- Date and time
- Department
- Symptoms
- Priority with icon
- Status badge
- Action buttons (for doctors)

#### `src/components/DoctorDashboard.jsx`
**Purpose:** Doctor appointment management
**Features:**
- Priority-based appointment sorting
- Separate tabs for Emergency/Urgent/Normal/All
- Statistics cards
- Accept/Reject/Reschedule actions
- Patient symptom details
- All appointments table view

**Sorting:**
- Emergency (Red) first
- Urgent (Orange) second
- Normal (Green) third

#### `src/components/AdminPanel.jsx`
**Purpose:** System administration and monitoring
**Sections:**
1. Patients - View all patient records
2. Doctors - View all doctors and their appointment counts
3. Appointments - System-wide appointment records
4. Queries - All health queries submitted
5. Emergency - Combined emergency appointments and queries

**Features:**
- System statistics (counts)
- Emergency case highlighting
- Patient information table
- Doctor information with workload
- Appointment status tracking
- Query management

## Data Flow Architecture

### User Authentication Flow
```
Login Page
    ↓
Role Selection
    ↓
Credentials Check
    ↓
Role-Based Redirect
    ├→ Patient → PatientDashboard
    ├→ Doctor → DoctorDashboard
    └→ Admin → AdminPanel
```

### Appointment Creation Flow
```
Patient enters symptoms
    ↓
System suggests department (utils.js)
    ↓
System finds doctors in department
    ↓
Patient selects doctor + date/time
    ↓
Appointment created and stored
    ↓
Doctor sees in dashboard (sorted by priority)
    ↓
Doctor accepts/rejects/reschedules
```

### Query Submission Flow
```
Patient submits symptoms
    ↓
System analyzes for specialization
    ↓
Query stored with department suggestion
    ↓
Appears in Admin panel
    ↓
Doctor can review and respond
```

## Key Algorithms

### Symptom Analysis (utils.js)
- Converts symptoms to lowercase
- Checks against symptom-specialization mapping
- Returns matching specialization
- Falls back to "General Medicine"
- Supports partial keyword matching

### Priority Sorting
- Creates priority order: Emergency(0) < Urgent(1) < Normal(2)
- Sorts array by priority value
- Maintains original order for same priority

### Role-Based Access
- Checks user.role against route requirements
- Redirects unauthorized users to login
- Protects all dashboard routes

## Mock Data Structure

### Patient Object
```javascript
{
  id: number,
  name: string,
  email: string,
  password: string,
  age: number,
  gender: 'M' | 'F' | 'O',
  symptoms: string,
  role: 'patient'
}
```

### Doctor Object
```javascript
{
  id: number,
  name: string,
  specialization: string,
  email: string,
  password: string,
  role: 'doctor'
}
```

### Appointment Object
```javascript
{
  id: number,
  patientId: number,
  patientName: string,
  doctorId: number,
  doctorName: string,
  department: string,
  date: string (YYYY-MM-DD),
  time: string (HH:MM AM/PM),
  priority: 'Normal' | 'Urgent' | 'Emergency',
  status: 'pending' | 'accepted' | 'rejected' | 'rescheduled',
  symptoms: string,
  createdAt: ISO timestamp
}
```

### Query Object
```javascript
{
  id: number,
  patientId: number,
  patientName: string,
  age: number,
  gender: string,
  symptoms: string,
  duration: string,
  urgency: 'Normal' | 'Urgent' | 'Emergency',
  suggestedDepartment: string,
  contactNumber: string,
  status: 'open' | 'in-review' | 'resolved',
  createdAt: ISO timestamp
}
```

## Styling Organization

### Color Palette
```css
--primary-color: #0f6ba5       /* Medical blue */
--primary-light: #1d8ac9       /* Light blue */
--primary-dark: #054a7a        /* Dark blue */
--secondary-color: #10b981     /* Green (success) */
--accent-red: #ef4444          /* Red (urgent) */
--accent-orange: #f59e0b       /* Orange (warning) */
--background: #f8fafb          /* Light gray bg */
--surface: #ffffff             /* White cards */
```

### Responsive Breakpoints
- Desktop: >= 1024px
- Tablet: 769px - 1023px (grid adjustments)
- Mobile: <= 768px (single column, reduced padding)
- Small Mobile: <= 480px (compact layouts)

## Component Hierarchy

```
App
├── Navbar
└── Routes
    ├── Login
    ├── Register
    ├── PatientDashboard
    │   ├── QueryForm
    │   ├── AppointmentForm
    │   └── AppointmentCard
    ├── DoctorDashboard
    │   └── AppointmentCard
    └── AdminPanel
```

## localStorage Usage

Stores authenticated user session:
```javascript
localStorage.setItem('user', JSON.stringify(userData))
localStorage.getItem('user')
localStorage.removeItem('user')
```

Session persists across page refreshes within same browser.

## Development Notes

### Adding New Features
1. Add new component in `src/components/`
2. Import and add route in `App.jsx`
3. Add styles to `App.css`
4. Add utility functions to `utils.js` if needed
5. Update mock data in `App.jsx` if new entities needed

### Testing Flow
- Use demo credentials provided in README
- Test all three roles
- Check responsive design at different screen sizes
- Verify form validation
- Test emergency case highlighting
- Verify doctor suggestion based on symptoms

### Customization
- Modify colors in `App.css` CSS variables
- Add more mock patients/doctors in `App.jsx`
- Change symptom-department mapping in `utils.js`
- Adjust responsive breakpoints in `App.css`
- Modify form fields in component JSX files

---

This structure provides a complete, production-ready frontend application that can be easily extended or integrated with a backend API.
