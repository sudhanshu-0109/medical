// ============================================================
//  SYMPTOM LIST — Indian patient context, grouped by department
// ============================================================
export const SYMPTOM_CATEGORIES = [
    {
        category: 'Heart & Chest',
        department: 'Cardiology',
        icon: '❤️',
        symptoms: [
            'Chest Pain', 'Heart Palpitations', 'Shortness of Breath',
            'High Blood Pressure', 'Low Blood Pressure', 'Irregular Heartbeat',
            'Chest Tightness', 'Swollen Ankles', 'Dizziness on Standing'
        ]
    },
    {
        category: 'Fever & Infection',
        department: 'General Medicine',
        icon: '🌡️',
        symptoms: [
            'High Fever', 'Dengue Symptoms', 'Typhoid Fever', 'Malaria Chills',
            'Body Weakness', 'Loss of Appetite', 'Fatigue', 'Chikungunya Pain',
            'Viral Infection', 'Cold & Cough', 'Sore Throat', 'Body Ache'
        ]
    },
    {
        category: 'Stomach & Digestion',
        department: 'Gastroenterology',
        icon: '🫃',
        symptoms: [
            'Acidity / Heartburn', 'Stomach Pain', 'Diarrhoea', 'Constipation',
            'Nausea & Vomiting', 'Bloating / Gas', 'Food Poisoning',
            'Loss of Appetite', 'Blood in Stool', 'Jaundice'
        ]
    },
    {
        category: 'Bones & Joints',
        department: 'Orthopedics',
        icon: '🦴',
        symptoms: [
            'Knee Pain', 'Back Pain', 'Neck Pain', 'Joint Pain',
            'Shoulder Pain', 'Hip Pain', 'Bone Fracture', 'Arthritis',
            'Muscle Cramps', 'Slip Disc', 'Ankle Sprain', 'Sports Injury'
        ]
    },
    {
        category: 'Skin & Hair',
        department: 'Dermatology',
        icon: '🧴',
        symptoms: [
            'Skin Rash', 'Itching / Allergies', 'Acne / Pimples', 'Eczema',
            'Psoriasis', 'Fungal Infection', 'Hair Fall', 'Dark Spots',
            'Dandruff', 'Urticaria (Hives)', 'Dry Skin', 'Skin Infection'
        ]
    },
    {
        category: 'Lungs & Breathing',
        department: 'Pulmonology',
        icon: '🫁',
        symptoms: [
            'Chronic Cough', 'Asthma Attack', 'Breathlessness', 'Wheezing',
            'Chest Congestion', 'TB Symptoms', 'Dust Allergy', 'Snoring',
            'Sputum / Phlegm', 'Breathing Problem at Night'
        ]
    },
    {
        category: 'Teeth & Gums',
        department: 'Dentist',
        icon: '🦷',
        symptoms: [
            'Toothache', 'Bleeding Gums', 'Swollen Gums', 'Tooth Sensitivity',
            'Broken Tooth', 'Mouth Ulcer', 'Bad Breath', 'Cavity / Decay',
            'Wisdom Tooth Pain', 'Jaw Pain'
        ]
    },
    {
        category: 'Head & Nerves',
        department: 'Neurology',
        icon: '🧠',
        symptoms: [
            'Severe Headache', 'Migraine', 'Dizziness / Vertigo', 'Numbness',
            'Memory Loss', 'Seizures', 'Paralysis', 'Tremors / Shaking',
            'Loss of Consciousness', 'Stroke Symptoms', 'Nerve Pain', 'Insomnia'
        ]
    },
    {
        category: 'Eyes',
        department: 'Ophthalmology',
        icon: '👁️',
        symptoms: [
            'Blurred Vision', 'Eye Pain', 'Red Eye', 'Eye Irritation',
            'Watery Eyes', 'Cataract', 'Glaucoma', 'Eye Floaters',
            'Night Blindness', 'Eye Discharge'
        ]
    },
    {
        category: 'Women\'s Health',
        department: 'Gynaecology',
        icon: '🌸',
        symptoms: [
            'Irregular Periods', 'PCOS Symptoms', 'Excessive Bleeding',
            'Pelvic Pain', 'Vaginal Discharge', 'Breast Pain',
            'Menopausal Symptoms', 'Pregnancy Discomfort'
        ]
    },
    {
        category: 'Diabetes & Hormones',
        department: 'Endocrinology',
        icon: '🩸',
        symptoms: [
            'High Blood Sugar', 'Excessive Thirst', 'Frequent Urination',
            'Unexplained Weight Gain', 'Unexplained Weight Loss',
            'Thyroid Issues', 'Fatigue & Weakness', 'Hormonal Imbalance'
        ]
    },
    {
        category: 'Kidney & Urine',
        department: 'Nephrology',
        icon: '🫘',
        symptoms: [
            'Burning Urination', 'Blood in Urine', 'Kidney Stone Pain',
            'UTI (Urinary Tract Infection)', 'Frequent Urination at Night',
            'Swollen Face / Legs', 'Reduced Urine Output'
        ]
    },
];

// ============================================================
//  SYMPTOM TO SPECIALIZATION MAPPING (for auto-suggest)
// ============================================================
const symptomToDept = {};
SYMPTOM_CATEGORIES.forEach(cat => {
    cat.symptoms.forEach(s => {
        symptomToDept[s.toLowerCase()] = cat.department;
    });
});

// Extra keyword shortcuts
const keywordMap = {
    'chest': 'Cardiology', 'heart': 'Cardiology', 'cardiac': 'Cardiology',
    'fever': 'General Medicine', 'cold': 'General Medicine', 'weakness': 'General Medicine', 'body ache': 'General Medicine',
    'stomach': 'Gastroenterology', 'abdomen': 'Gastroenterology', 'digestion': 'Gastroenterology',
    'knee': 'Orthopedics', 'bone': 'Orthopedics', 'joint': 'Orthopedics', 'back': 'Orthopedics', 'fracture': 'Orthopedics',
    'skin': 'Dermatology', 'rash': 'Dermatology', 'acne': 'Dermatology', 'itch': 'Dermatology',
    'breathing': 'Pulmonology', 'cough': 'Pulmonology', 'lung': 'Pulmonology', 'asthma': 'Pulmonology',
    'tooth': 'Dentist', 'gum': 'Dentist', 'dental': 'Dentist',
    'headache': 'Neurology', 'migraine': 'Neurology', 'nerve': 'Neurology', 'dizziness': 'Neurology',
    'eye': 'Ophthalmology', 'vision': 'Ophthalmology',
    'period': 'Gynaecology', 'pcos': 'Gynaecology', 'pregnancy': 'Gynaecology',
    'sugar': 'Endocrinology', 'thyroid': 'Endocrinology', 'diabetes': 'Endocrinology',
    'kidney': 'Nephrology', 'urine': 'Nephrology', 'uti': 'Nephrology',
};

export const getSpecializationFromSymptoms = (symptoms) => {
    if (!symptoms || symptoms.trim() === '') return 'General Medicine';
    const lower = symptoms.toLowerCase();
    for (const [key, dept] of Object.entries(symptomToDept)) {
        if (lower.includes(key)) return dept;
    }
    for (const [kw, dept] of Object.entries(keywordMap)) {
        if (lower.includes(kw)) return dept;
    }
    return 'General Medicine';
};

export const getDoctorsBySpecialization = (doctors, specialization) =>
    doctors.filter(doc => doc.specialization === specialization);

// ============================================================
//  QUEUE NUMBER (localStorage persisted)
// ============================================================
export const getNextQueueNumber = () => {
    const current = parseInt(localStorage.getItem('queueCounter') || '0', 10);
    const next = current + 1;
    localStorage.setItem('queueCounter', String(next));
    return next;
};

// ============================================================
//  PRIORITY HELPERS
// ============================================================
export const getUrgencyColor = (priority) => {
    switch (priority?.toLowerCase()) {
        case 'emergency': return '#ef4444';
        case 'urgent': return '#f59e0b';
        case 'normal': return '#10b981';
        default: return '#6b7280';
    }
};

export const getUrgencyIcon = (priority) => {
    switch (priority?.toLowerCase()) {
        case 'emergency': return '🔴';
        case 'urgent': return '🟡';
        case 'normal': return '🟢';
        default: return '⚪';
    }
};

export const sortAppointmentsByPriority = (appointments) => {
    const order = { Emergency: 0, Urgent: 1, Normal: 2 };
    return [...appointments].sort((a, b) => {
        const p = (order[a.priority] ?? 3) - (order[b.priority] ?? 3);
        if (p !== 0) return p;
        return (a.queueNumber || 999) - (b.queueNumber || 999);
    });
};

export const sortAppointmentsByQueue = (appointments) =>
    [...appointments].sort((a, b) => (a.queueNumber || 999) - (b.queueNumber || 999));

// ============================================================
//  DATE / TIME HELPERS
// ============================================================
export const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-IN', options);
    } catch {
        return dateString;
    }
};

export const formatTime = (timeString) => timeString || '—';

export const formatDateTime = (isoString) => {
    if (!isoString) return '—';
    try {
        return new Date(isoString).toLocaleString('en-IN', {
            day: 'numeric', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
    } catch {
        return isoString;
    }
};
