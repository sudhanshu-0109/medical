# 🏥 Smart Healthcare Triage & Appointment System

A **full-stack healthcare web application** that helps patients quickly find the correct doctor based on their symptoms and book an appointment instantly.

This project was built for a **hackathon** to demonstrate how intelligent triage systems can reduce hospital waiting time and improve patient routing.

---

# 🚀 Project Overview

Patients often do not know which medical department to visit.

This system analyzes patient symptoms and automatically:

* Determines **symptom severity**
* Recommends the correct **medical department**
* Assigns a **doctor**
* Shows **available appointment slots**
* Allows patients to **book appointments instantly**

The system simulates an **AI-assisted hospital triage and appointment platform**.

---

# 🧠 Key Features

### 🔍 Symptom Analysis

Patients describe their symptoms and the system determines the appropriate medical department.

### ⚠ Severity Detection

Symptoms are categorized into:

* Low
* Medium
* High (Emergency)

If high severity is detected, the system warns the patient.

### 👨‍⚕️ Smart Doctor Assignment

The backend automatically selects a doctor from the recommended department.

### 🕒 Doctor Availability Slots

Doctors have predefined available appointment slots.

Each slot includes:

* Date
* Time
* Estimated waiting time

### 📅 Appointment Booking

Patients can select a time slot and book an appointment.

### 🎫 Appointment Token System

After booking, the system generates a **unique token number**.

Example:

```
Token: A012
```

### 💡 Recommendation Reason

The system explains **why a specific doctor or department was recommended**.

Example:

```
Symptoms matched with heart-related conditions,
therefore the Cardiology department was recommended.
```

### ✨ Symptom Suggestions

While typing symptoms, suggestions appear such as:

* Fever
* Chest Pain
* Skin Rash
* Joint Pain

---

# 🛠 Tech Stack

Frontend

* React (Vite)

Backend

* Django
* Django REST Framework

Database

* SQLite

API Communication

* REST API (JSON)

---

# 📂 Project Structure

```
healthcare/
│
├── backend/
│   ├── api/
│   ├── config/
│   └── manage.py
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── services/
```

---

# ⚙ Installation & Setup

## 1️⃣ Clone Repository

```
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

---

# 🔧 Run Backend (Django)

Go to backend folder

```
cd backend
```

Create virtual environment

```
python -m venv venv
```

Activate virtual environment

Windows

```
venv\Scripts\activate
```

Install dependencies

```
pip install -r requirements.txt
```

Run migrations

```
python manage.py migrate
```

Start backend server

```
python manage.py runserver
```

Backend runs at

```
http://127.0.0.1:8000
```

---

# 💻 Run Frontend (React)

Open new terminal

Install dependencies

```
npm install
```

Run development server

```
npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

# 🔄 Application Flow

```
Patient enters symptoms
        ↓
Backend analyzes symptoms
        ↓
System detects severity
        ↓
Recommended department & doctor
        ↓
Available appointment slots displayed
        ↓
Patient selects slot
        ↓
Appointment booked
        ↓
Token number generated
```

---

# 🎯 Hackathon Value

This project demonstrates a **smart healthcare triage system** that can:

* Reduce incorrect department visits
* Improve hospital workflow
* Reduce waiting time
* Automate appointment scheduling

It showcases how **AI-inspired decision systems can improve healthcare efficiency**.

---

# 📌 Future Improvements

* Real AI symptom analysis using LLMs
* Doctor dashboards
* Patient login system
* SMS appointment notifications
* Hospital analytics dashboard

---

# 👨‍💻 Author

Built for a **Hackathon Project** using modern full-stack technologies.

--
