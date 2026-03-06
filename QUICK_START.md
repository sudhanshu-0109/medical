# HealthCare+ Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install and Run
```bash
# Navigate to project directory
cd healthcare-platform

# Install dependencies
npm install

# Start development server
npm start
```

The app will automatically open at `http://localhost:3000`

### Step 2: Login
Click **Login** on the navbar and select a role to try different features.

## 👤 Demo Accounts

### 1️⃣ Patient Account
```
Email: rahul@patient.com
Password: patient123
```
**What you can do:**
- View your profile (age, gender, symptoms)
- Submit health queries with auto-generated doctor suggestions
- Book appointments with doctors
- Track appointment status
- View query history

### 2️⃣ Doctor Account
```
Email: rajesh@hospital.com
Password: doctor123
```
**What you can do:**
- View all appointments sorted by priority (Emergency → Urgent → Normal)
- Accept or reject appointment requests
- Reschedule appointments
- View patient symptoms and medical history

### 3️⃣ Admin Account
```
Email: admin@hospital.com
Password: admin123
```
**What you can do:**
- Monitor all patients and doctors
- Track all appointments across system
- View emergency cases
- See health query submissions
- System-wide analytics and statistics

---

## 🎯 Use Case Scenarios

### Scenario 1: Patient Submitting a Query

#### Steps:
1. Login with **rahul@patient.com / patient123**
2. In Patient Dashboard, click **Submit Query** tab
3. Enter symptoms: "chest pain"
4. System auto-suggests: **Cardiology**
5. System shows doctors: **Dr Rajesh Sharma**, **Dr Amit Khanna**
6. Select duration and urgency level
7. Click **Submit Query**
8. You'll see success message ✓

#### What Happens:
- Query stored in system
- Doctor receives notification (simulated)
- Admin can monitor in Emergency section
- Query appears in your history

---

### Scenario 2: Booking an Appointment

#### Steps:
1. Login as patient (rahul@patient.com)
2. Click **Book Appointment** tab
3. Enter symptoms: "headache"
4. System auto-suggests: **Neurology**
5. Select doctor: **Dr Kavita Nair**
6. Choose date: Pick any day after today
7. Select time: "10:00 AM"
8. Set priority: Select **Emergency** for urgent cases
9. Click **Book Appointment**

#### What Happens:
- Appointment created with status "pending"
- Doctor sees in their dashboard
- If Emergency: Highlighted in red in doctor view
- Appointment appears in your "My Appointments" tab
- You can track status updates

---

### Scenario 3: Doctor Managing Appointments

#### Steps:
1. Login as doctor: **rajesh@hospital.com / doctor123**
2. You see 4 stat cards showing:
   - 🔴 Emergency Cases count
   - 🟡 Urgent Cases count
   - 🟢 Normal Cases count
   - 📋 Total Appointments
3. Click **Emergency** tab to see emergency cases
4. For each appointment you can:
   - ✓ **Accept** - Confirm the appointment
   - 📅 **Reschedule** - Change date/time
   - ✕ **Reject** - Decline with reason
5. Click **All Appointments** to see table view

#### What You'll See:
- Patient name and symptoms
- Appointment date and time
- Current status
- Priority level (color-coded)
- Action buttons for each appointment

---

### Scenario 4: Admin Monitoring System

#### Steps:
1. Login as admin: **admin@hospital.com / admin123**
2. Dashboard shows:
   - Total patients: 20
   - Total doctors: 10
   - Total appointments: Count
   - Emergency cases: Count
3. Click different tabs to explore:
   - **Patients Tab** - View all patient records with symptoms
   - **Doctors Tab** - See each doctor's appointment count
   - **Appointments Tab** - Full appointment database
   - **Queries Tab** - All health queries submitted
   - **Emergency Tab** - Combined emergency view

#### Features:
- Search and filter data (in table views)
- Export capability (print tables)
- Real-time statistics
- Emergency case highlighting

---

## 🔄 Appointment Status Flow

```
Booking
   ↓
Status: "pending" (Waiting for doctor review)
   ↓
Doctor accepts/rejects/reschedules
   ↓
Status: "accepted" / "rejected" / "rescheduled"
   ↓
Patient can see final status in My Appointments
```

---

## 💡 Auto-Suggestion System

### How It Works:
When you type symptoms in Query or Appointment forms:

#### Example 1: Enter "chest pain"
```
System recognizes: "chest pain" → Maps to "Cardiology"
Shows doctors: Dr Rajesh Sharma, Dr Amit Khanna
You can: Accept suggestion or override
```

#### Example 2: Enter "headache"
```
System recognizes: "headache" → Maps to "Neurology"
Shows doctors: Dr Kavita Nair
You can: Accept or choose different department
```

#### Full Symptom-Specialization Map:
| Symptom | Specialization |
|---------|----------------|
| chest pain, heart pain | Cardiology |
| fever, cold, fatigue | General Medicine |
| cough, breathing, asthma | Pulmonology |
| joint pain, bone pain, fracture | Orthopedics |
| rash, acne, allergy | Dermatology |
| tooth pain, gum pain | Dentist |
| headache, migraine | Neurology |
| eye irritation, blurred vision | Ophthalmology |

---

## 🎨 Visual Indicators

### Priority Levels:
- 🔴 **Emergency** = Red (Immediate attention needed)
- 🟡 **Urgent** = Orange (Soon attention needed)
- 🟢 **Normal** = Green (Regular appointment)

### Status Badges:
- Pending (Orange) = Awaiting review
- Accepted (Green) = Confirmed
- Rejected (Red) = Not available
- Completed (Blue) = Finished

---

## 📋 Common Tasks

### ✅ How to Create New Patient Account
1. Click **Register** in navbar
2. Fill all required fields (*)
3. Enter symptoms (optional)
4. Click **Create Account**
5. Automatically logged in
6. Redirected to Patient Dashboard

### ✅ How to View Query History
1. Login as patient
2. Click **Query History** tab
3. See all submitted queries in table
4. Shows symptoms, duration, urgency, status

### ✅ How to Emergency Case
1. Patient books appointment
2. Selects priority: **Emergency**
3. Appointment appears with 🔴 badge
4. Doctor sees with RED highlight
5. Admin sees in Emergency section

### ✅ How to Reschedule Appointment (Doctor)
1. Login as doctor
2. Find appointment in any tab
3. Click **Reschedule** button
4. Enter new date when prompted
5. Enter new time when prompted
6. Status changes to "rescheduled"

### ✅ How to Reject Appointment
1. Login as doctor
2. Click **Reject** button
3. Enter reason when prompted
4. Status changes to "rejected"
5. Patient sees "rejected" status

---

## 🔍 Testing Tips

### Test Emergency Flow
1. Login as **priya@patient.com** (any patient)
2. Book appointment with "emergency" priority
3. Login as **rajesh@hospital.com** (doctor)
4. See appointment highlighted in RED
5. Accept/Reject to test workflow

### Test Doctor Suggestions
Try entering different symptoms:
- "chest pain" → Cardiology ✓
- "skin rash" → Dermatology ✓
- "headache" → Neurology ✓
- "cough" → Pulmonology ✓
- "unknown thing" → General Medicine (default) ✓

### Test Admin Analytics
1. Login as admin
2. View patient count (20)
3. View doctor count (10)
4. Check appointment statistics
5. Monitor emergency cases
6. View query submissions

---

## 🐛 Troubleshooting

### Issue: Can't login
**Solution:** 
- Verify email and password match exactly
- Check role selection matches account type
- Clear browser cache and try again

### Issue: Appointment not appearing
**Solution:**
- Confirm doctor is selected
- Ensure date is tomorrow or later
- Check time slot is selected
- Click browser back and try again

### Issue: Doctor suggestion not showing
**Solution:**
- Enter at least 3 characters
- Use common symptom keywords
- Check symptom mapping list above
- Falls back to "General Medicine" if no match

### Issue: Data lost on refresh
**Solution:**
- This is normal - mock data stored in memory
- Login again to get fresh data
- Data persists during session until refresh
- To persist data, integrate with backend

---

## 📱 Mobile Experience

The application is fully responsive:

### Mobile (< 768px)
- Single column layout
- Larger touch targets
- Simplified tables
- Full-width forms
- Hamburger menu support

### Tablet (768px - 1024px)
- 2 column grid
- Balanced spacing
- Adjusted tables
- Readable forms

### Desktop (> 1024px)
- Full responsive grid
- Multi-column layouts
- Complete tables
- Optimal spacing

---

## 🎓 Learning Path

### Day 1: Explore as Patient
- Create account
- View profile
- Submit 2-3 queries
- Book appointment

### Day 2: Explore as Doctor
- Login as doctor
- Review appointments
- Accept/reject some
- See patient symptoms

### Day 3: Explore as Admin
- Monitor all activity
- Check emergency cases
- View statistics
- Understand system scope

### Day 4: Test Edge Cases
- Try invalid data
- Test emergency flow
- Check mobile view
- Verify form validation

---

## 🚀 Next Steps

### To Customize:
1. Modify patient names/symptoms in App.jsx
2. Change doctor list in App.jsx
3. Update colors in App.css (CSS variables)
4. Adjust department mapping in utils.js
5. Add/remove form fields in components

### To Extend:
1. Add email notification feature
2. Implement prescription management
3. Add patient medical history
4. Create appointment reminders
5. Build video consultation
6. Add payment processing
7. Implement backend API

### To Deploy:
1. Run `npm run build`
2. Deploy build folder to:
   - Vercel
   - Netlify
   - GitHub Pages
   - Your server
3. Connect to backend API when ready

---

## 📞 Support

### Common Questions

**Q: How do I change a patient's symptoms?**
A: Currently stored on signup. To modify, you'd need to integrate database backend.

**Q: Can I add more doctors?**
A: Yes! Edit the mockDoctors array in App.jsx

**Q: How do I make this production-ready?**
A: Connect to backend API for data persistence, add authentication, enable real emails.

**Q: Can I customize the colors?**
A: Yes! Modify CSS variables in App.css

**Q: Does it work offline?**
A: Yes! Everything runs locally in browser.

---

**Happy Testing! 🏥**

For detailed documentation, see:
- `README.md` - Complete feature list
- `FILE_STRUCTURE.md` - Technical details
- Component files - Inline code comments

