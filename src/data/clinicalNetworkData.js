export const SPECIALTY_PROBLEMS = [
  { id: 'all', label: 'All Specialties', problem: 'All Medical Conditions', color: '#10b981' },
  { id: 'cardiology', label: 'Heart & Cardiology', problem: 'Heart Attack, Chest Pain, Arrhythmia, Bypass', color: '#e11d48' },
  { id: 'neurology', label: 'Brain & Neurology', problem: 'Stroke, Migraine, Epilepsy, Spine Care', color: '#8b5cf6' },
  { id: 'orthopedics', label: 'Bone & Orthopedics', problem: 'Fractures, Joint Replacement, Sports Injury', color: '#f59e0b' },
  { id: 'maternity', label: 'Maternity & Pregnancy', problem: 'Prenatal Care, High-Risk Delivery, NICU', color: '#ec4899' },
  { id: 'nephrology', label: 'Kidney & Nephrology', problem: 'Dialysis, Kidney Stones, Renal Transplant', color: '#06b6d4' },
  { id: 'pulmonology', label: 'Lungs & Respiratory', problem: 'Asthma, COPD, Sleep Apnea, ICU', color: '#14b8a6' },
  { id: 'pediatrics', label: 'Child & Pediatrics', problem: 'Child Vaccination, Pediatric Emergency', color: '#3b82f6' },
  { id: 'oncology', label: 'Cancer & Oncology', problem: 'Chemotherapy, Radiation, Tumor Board', color: '#f97316' }
];

export const MAP_REGIONS = [
  { id: 'chennai', name: 'Chennai', center: [13.0524, 80.2496], zoom: 12 },
  { id: 'bengaluru', name: 'Bengaluru', center: [12.9616, 77.5946], zoom: 12 },
  { id: 'mumbai', name: 'Mumbai', center: [19.046, 72.8656], zoom: 12 },
  { id: 'hyderabad', name: 'Hyderabad', center: [17.4239, 78.4483], zoom: 12 },
  { id: 'delhi', name: 'New Delhi', center: [28.5921, 77.219], zoom: 12 }
];

export const HOSPITALS_DIRECTORY = [
  {
    id: 'hosp_1',
    name: 'Apollo Heart & Multi-Specialty Institute',
    region: 'chennai',
    place: 'Greams Road, Chennai',
    lat: 13.0628,
    lng: 80.2519,
    specialties: ['cardiology', 'neurology', 'oncology'],
    bestFor: '24/7 Cardiac Cath Lab, Angioplasty, Bypass Surgery & Stroke ICU',
    rating: 4.9,
    emergency24x7: true,
    phone: '+91 44 2829 3333',
    waitTime: '10 mins ER triage',
    facilities: ['3D Cardiac Cath Lab', 'Stroke Neuro ICU', '24x7 Blood Bank', 'Robotic Surgery']
  },
  {
    id: 'hosp_2',
    name: 'MIOT International Ortho & Trauma Center',
    region: 'chennai',
    place: 'Manapakkam, Chennai',
    lat: 13.0213,
    lng: 80.1859,
    specialties: ['orthopedics', 'nephrology', 'cardiology'],
    bestFor: 'Joint Replacement, Trauma Fractures, Kidney Transplant & Dialysis',
    rating: 4.8,
    emergency24x7: true,
    phone: '+91 44 4200 2288',
    waitTime: '15 mins',
    facilities: ['Computer-Navigated Ortho', 'Renal Dialysis Unit', 'Trauma Helipad']
  },
  {
    id: 'hosp_3',
    name: 'Rainbow Women & Children Hospital',
    region: 'chennai',
    place: 'Guindy, Chennai',
    lat: 13.0102,
    lng: 80.2157,
    specialties: ['maternity', 'pediatrics'],
    bestFor: 'High-Risk Pregnancy Care, Level-III NICU & Pediatric Specialists',
    rating: 4.9,
    emergency24x7: true,
    phone: '+91 44 4862 5555',
    waitTime: '12 mins',
    facilities: ['Fetal Medicine Suite', 'Level-III NICU', '24x7 Obstetrician']
  },
  {
    id: 'hosp_4',
    name: 'Kauvery Lung & Cardiac Care Centre',
    region: 'chennai',
    place: 'Alwarpet, Chennai',
    lat: 13.0338,
    lng: 80.2564,
    specialties: ['pulmonology', 'cardiology', 'nephrology'],
    bestFor: 'Respiratory ICU, Sleep Apnea Lab, Heart Failure Clinic',
    rating: 4.7,
    emergency24x7: true,
    phone: '+91 44 4000 6000',
    waitTime: '14 mins',
    facilities: ['Bronchoscopy Suite', 'Sleep Lab', 'Cardiac Rehab']
  },
  {
    id: 'hosp_5',
    name: 'Narayana Institute of Cardiac Sciences',
    region: 'bengaluru',
    place: 'Bommasandra, Bengaluru',
    lat: 12.8256,
    lng: 77.6926,
    specialties: ['cardiology', 'pediatrics', 'pulmonology'],
    bestFor: 'Complex Heart Valve Surgery, Pediatric Cardiology & ECMO Care',
    rating: 4.9,
    emergency24x7: true,
    phone: '+91 80 7122 2222',
    waitTime: '8 mins ER triage',
    facilities: ['Hybrid Cath Lab', 'ECMO Life Support', '24x7 Blood Bank']
  },
  {
    id: 'hosp_6',
    name: 'Manipal Neuro & Spine Specialty Hospital',
    region: 'bengaluru',
    place: 'Old Airport Road, Bengaluru',
    lat: 12.9585,
    lng: 77.6488,
    specialties: ['neurology', 'orthopedics', 'oncology'],
    bestFor: 'Neurosurgery, Epilepsy Monitoring, Spine & Cancer Care',
    rating: 4.8,
    emergency24x7: true,
    phone: '+91 80 2502 4444',
    waitTime: '15 mins',
    facilities: ['3T MRI Neuro Suite', 'Spine Navigation', 'PET-CT Oncology']
  },
  {
    id: 'hosp_7',
    name: 'Cloudnine Maternity & Fetal Care',
    region: 'bengaluru',
    place: 'Jayanagar, Bengaluru',
    lat: 12.9279,
    lng: 77.5831,
    specialties: ['maternity', 'pediatrics'],
    bestFor: 'Pregnancy Care, Lamaze Delivery, Lactation & Newborn Care',
    rating: 4.8,
    emergency24x7: true,
    phone: '+91 80 6799 9999',
    waitTime: '10 mins',
    facilities: ['LDR Birthing Suites', 'NICU', 'Gestational Diabetes Clinic']
  },
  {
    id: 'hosp_8',
    name: 'Asian Heart & Vascular Institute',
    region: 'mumbai',
    place: 'Bandra Kurla Complex, Mumbai',
    lat: 19.0672,
    lng: 72.8669,
    specialties: ['cardiology', 'pulmonology'],
    bestFor: 'Preventive Cardiology, Beating-Heart Bypass & Vascular Intervention',
    rating: 4.9,
    emergency24x7: true,
    phone: '+91 22 6698 6666',
    waitTime: '10 mins',
    facilities: ['Cardiac ICU', '24x7 Chest Pain Clinic', 'Blood Component Bank']
  },
  {
    id: 'hosp_9',
    name: 'Kokilaben Multi-Specialty & Neuro Center',
    region: 'mumbai',
    place: 'Andheri West, Mumbai',
    lat: 19.1312,
    lng: 72.8251,
    specialties: ['neurology', 'orthopedics', 'oncology', 'maternity'],
    bestFor: 'Full-Time Specialist System for Neuro, Cancer, Ortho & Maternity',
    rating: 4.8,
    emergency24x7: true,
    phone: '+91 22 4269 6969',
    waitTime: '12 mins',
    facilities: ['Intra-Op MRI', 'Robotic Ortho', 'Maternal Fetal Unit']
  },
  {
    id: 'hosp_10',
    name: 'Yashoda Renal & Neuro Care Hospital',
    region: 'hyderabad',
    place: 'Somajiguda, Hyderabad',
    lat: 17.4258,
    lng: 78.4573,
    specialties: ['nephrology', 'neurology', 'cardiology'],
    bestFor: 'Renal Transplant, Acute Stroke Thrombectomy & Interventional Cardiology',
    rating: 4.8,
    emergency24x7: true,
    phone: '+91 40 4567 4567',
    waitTime: '11 mins',
    facilities: ['40-Bed Dialysis', 'Stroke Unit', '24x7 Cath Lab']
  },
  {
    id: 'hosp_11',
    name: 'AIIMS & National Heart-Neuro Trauma Center',
    region: 'delhi',
    place: 'Ansari Nagar, New Delhi',
    lat: 28.5672,
    lng: 77.21,
    specialties: ['cardiology', 'neurology', 'orthopedics', 'nephrology', 'oncology', 'pediatrics'],
    bestFor: 'Apex Tertiary Referral for Heart, Neuro, Trauma & All Complex Specialties',
    rating: 4.9,
    emergency24x7: true,
    phone: '+91 11 2658 8500',
    waitTime: '15 mins',
    facilities: ['Cardiothoracic Center', 'Jai Prakash Trauma Center', '24x7 Blood Bank']
  }
];

export const SPECIALIST_DOCTORS = [
  {
    id: 'doc_1',
    name: 'Dr. Arvind Subramanian',
    qualification: 'MD, DM (Cardiology), FACC',
    specialtyId: 'cardiology',
    specialtyName: 'Senior Interventional Cardiologist',
    hospitalId: 'hosp_1',
    hospitalName: 'Apollo Heart & Multi-Specialty Institute',
    location: 'Greams Road, Chennai • Cardiac Block Floor 3',
    timings: 'Mon–Sat • 09:00 AM – 04:00 PM',
    experience: '19 yrs',
    languages: 'English, Tamil, Hindi'
  },
  {
    id: 'doc_2',
    name: 'Dr. Meenakshi Sundaram',
    qualification: 'MBBS, DM (Neurology)',
    specialtyId: 'neurology',
    specialtyName: 'Stroke & Movement Disorder Neurologist',
    hospitalId: 'hosp_1',
    hospitalName: 'Apollo Heart & Multi-Specialty Institute',
    location: 'Greams Road, Chennai • Neuro Wing Suite 204',
    timings: 'Mon–Fri • 10:00 AM – 05:00 PM',
    experience: '15 yrs',
    languages: 'English, Tamil, Malayalam'
  },
  {
    id: 'doc_3',
    name: 'Dr. Vikramaditya Rao',
    qualification: 'MS (Orthopedics), Joint Replacement Fellow',
    specialtyId: 'orthopedics',
    specialtyName: 'Robotic Knee & Spine Surgeon',
    hospitalId: 'hosp_2',
    hospitalName: 'MIOT International Ortho & Trauma Center',
    location: 'Manapakkam, Chennai • Ortho Pavilion 1',
    timings: 'Mon–Sat • 08:30 AM – 02:30 PM',
    experience: '17 yrs',
    languages: 'English, Tamil, Telugu'
  },
  {
    id: 'doc_4',
    name: 'Dr. Priyaadarshini Selvam',
    qualification: 'MD (OB-GYN), Fellowship in Fetal Medicine',
    specialtyId: 'maternity',
    specialtyName: 'High-Risk Pregnancy & Maternal Specialist',
    hospitalId: 'hosp_3',
    hospitalName: 'Rainbow Women & Children Hospital',
    location: 'Guindy, Chennai • Maternal Wing Floor 2',
    timings: 'Mon–Sat • 09:30 AM – 06:00 PM',
    experience: '14 yrs',
    languages: 'English, Tamil, Hindi'
  },
  {
    id: 'doc_5',
    name: 'Dr. Rajeshwari Menon',
    qualification: 'MD, DM (Nephrology)',
    specialtyId: 'nephrology',
    specialtyName: 'Senior Nephrologist & Transplant Physician',
    hospitalId: 'hosp_4',
    hospitalName: 'Kauvery Lung & Cardiac Care Centre',
    location: 'Alwarpet, Chennai • Renal Care Unit 4',
    timings: 'Tue–Sun • 10:00 AM – 04:00 PM',
    experience: '16 yrs',
    languages: 'English, Malayalam, Tamil'
  },
  {
    id: 'doc_6',
    name: 'Dr. Siddharth Hegde',
    qualification: 'MD, DM (Pulmonary & Critical Care)',
    specialtyId: 'pulmonology',
    specialtyName: 'Interventional Pulmonologist & Sleep Specialist',
    hospitalId: 'hosp_4',
    hospitalName: 'Kauvery Lung & Cardiac Care Centre',
    location: 'Alwarpet, Chennai • Respiratory Lab 2',
    timings: 'Mon–Sat • 11:00 AM – 05:30 PM',
    experience: '12 yrs',
    languages: 'English, Kannada, Tamil'
  },
  {
    id: 'doc_7',
    name: 'Dr. Devi Prasad Shetty Jr.',
    qualification: 'MS, MCh (Cardiothoracic Surgery)',
    specialtyId: 'cardiology',
    specialtyName: 'Chief Cardiac Surgeon',
    hospitalId: 'hosp_5',
    hospitalName: 'Narayana Institute of Cardiac Sciences',
    location: 'Bommasandra, Bengaluru • Heart Tower 1',
    timings: 'Mon–Sat • 09:00 AM – 03:00 PM',
    experience: '21 yrs',
    languages: 'English, Kannada, Hindi'
  },
  {
    id: 'doc_8',
    name: 'Dr. Ananya Deshmukh',
    qualification: 'MD (Pediatrics), Fellowship in Neonatology',
    specialtyId: 'pediatrics',
    specialtyName: 'Pediatrician & NICU Specialist',
    hospitalId: 'hosp_7',
    hospitalName: 'Cloudnine Maternity & Fetal Care',
    location: 'Jayanagar, Bengaluru • Child Care Floor 1',
    timings: 'Mon–Sat • 09:30 AM – 05:00 PM',
    experience: '13 yrs',
    languages: 'English, Kannada, Marathi'
  },
  {
    id: 'doc_9',
    name: 'Dr. Farhan Merchant',
    qualification: 'MD, DM (Cardiology)',
    specialtyId: 'cardiology',
    specialtyName: 'Preventive & Electrophysiology Cardiologist',
    hospitalId: 'hosp_8',
    hospitalName: 'Asian Heart & Vascular Institute',
    location: 'BKC, Mumbai • Electrophysiology Suite 5',
    timings: 'Mon–Fri • 10:00 AM – 06:00 PM',
    experience: '18 yrs',
    languages: 'English, Hindi, Marathi'
  },
  {
    id: 'doc_10',
    name: 'Dr. Sunita Kulkarni',
    qualification: 'MD, DM (Medical Oncology)',
    specialtyId: 'oncology',
    specialtyName: 'Precision Medical Oncologist',
    hospitalId: 'hosp_9',
    hospitalName: 'Kokilaben Multi-Specialty & Neuro Center',
    location: 'Andheri West, Mumbai • Cancer Center Floor 4',
    timings: 'Mon–Sat • 09:00 AM – 04:00 PM',
    experience: '16 yrs',
    languages: 'English, Hindi, Marathi'
  }
];

export const BLOOD_COMPATIBILITY_DONORS = {
  'A+': ['A+', 'A-', 'O+', 'O-'],
  'A-': ['A-', 'O-'],
  'B+': ['B+', 'B-', 'O+', 'O-'],
  'B-': ['B-', 'O-'],
  'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  'AB-': ['AB-', 'A-', 'B-', 'O-'],
  'O+': ['O+', 'O-'],
  'O-': ['O-']
};

export const INITIAL_REGISTERED_DONORS = [
  { id: 'dnr_1', name: 'Karthik Rajan', bloodGroup: 'A+', place: 'Chennai', age: 26, available: true, lastDonated: '5 months ago' },
  { id: 'dnr_2', name: 'Divya Bharathi', bloodGroup: 'A+', place: 'Chennai', age: 24, available: true, lastDonated: 'First-time eligible' },
  { id: 'dnr_3', name: 'Surya Narayanan', bloodGroup: 'O-', place: 'Chennai', age: 31, available: true, lastDonated: '6 months ago' },
  { id: 'dnr_4', name: 'Neha Sharma', bloodGroup: 'B+', place: 'Bengaluru', age: 29, available: true, lastDonated: '4 months ago' },
  { id: 'dnr_5', name: 'Mohammed Imran', bloodGroup: 'A+', place: 'Coimbatore', age: 33, available: true, lastDonated: '8 months ago' },
  { id: 'dnr_6', name: 'Lakshmi Priya', bloodGroup: 'O+', place: 'Chennai', age: 27, available: true, lastDonated: '7 months ago' },
  { id: 'dnr_7', name: 'Rohan Verma', bloodGroup: 'AB+', place: 'Mumbai', age: 30, available: true, lastDonated: '5 months ago' },
  { id: 'dnr_8', name: 'Anjali Menon', bloodGroup: 'A-', place: 'Hyderabad', age: 28, available: true, lastDonated: '6 months ago' }
];

export const INITIAL_BLOOD_REQUESTS = [
  {
    id: 'breq_1',
    patientName: 'Ramesh Babu (Cardiac Bypass)',
    bloodGroup: 'A+',
    units: 2,
    hospital: 'Apollo Heart & Multi-Specialty Institute',
    place: 'Chennai',
    urgency: 'Critical',
    postedAt: '18 mins ago',
    contactNote: 'Pre-operative cardiac surgery support at Blood Bank Counter 2',
    pledgedDonors: ['Karthik Rajan']
  },
  {
    id: 'breq_2',
    patientName: 'Baby Aarav (NICU Support)',
    bloodGroup: 'O+',
    units: 1,
    hospital: 'Rainbow Women & Children Hospital',
    place: 'Chennai',
    urgency: 'Urgent',
    postedAt: '45 mins ago',
    contactNote: 'Pediatric ward pediatric transfusion desk',
    pledgedDonors: []
  },
  {
    id: 'breq_3',
    patientName: 'Suresh Gowda (Trauma Care)',
    bloodGroup: 'B+',
    units: 3,
    hospital: 'Manipal Neuro & Spine Specialty Hospital',
    place: 'Bengaluru',
    urgency: 'Urgent',
    postedAt: '2 hours ago',
    contactNote: 'Orthopedic trauma surgery requirement',
    pledgedDonors: []
  }
];

export const REPORT_ANALYSIS_PRESETS = [
  {
    id: 'cardiac-lipid',
    label: 'Lipid Profile & Cardiac ECG Report',
    category: 'Cardiology',
    summary:
      'Elevated LDL cholesterol or borderline ECG T-wave findings indicate elevated cardiovascular workload that responds well to timely cardiologist follow-up and nutrition changes.',
    nextSteps: [
      'Book a consultation with a Cardiologist within 3–5 days (bring ECG strip & Lipid sheet).',
      'Reduce saturated fats, fried foods, and excess sodium immediately; add oats, walnuts, and leafy greens.',
      'Begin 30 minutes of brisk walking daily only if you have zero chest pain or breathlessness.',
      'Repeat fasting Lipid Profile and HbA1c in 8–12 weeks as advised by your doctor.'
    ],
    specialistId: 'cardiology',
    specialistName: 'Interventional / Preventive Cardiologist',
    dietFocus: 'Omega-3 rich foods, soluble fiber (oats/flaxseed), zero trans fats, <5g salt/day.',
    redFlags: 'Visit ER immediately if you feel chest tightness, left arm/jaw pain, sweating, or sudden dizziness.'
  },
  {
    id: 'diabetes-hba1c',
    label: 'Blood Sugar / HbA1c Metabolic Report',
    category: 'Metabolic & Endocrine',
    summary:
      'HbA1c ≥ 6.5% or elevated fasting glucose reflects sustained higher average blood sugar over 3 months and requires structured meal timing and medical evaluation.',
    nextSteps: [
      'Schedule a Diabetologist / Physician appointment to review medication or lifestyle targets.',
      'Switch to low-glycemic whole grains (millets, brown rice, broken wheat) and add fiber before carbs.',
      'Walk for 15 minutes after lunch and dinner to blunt post-meal glucose spikes.',
      'Maintain 2.8–3.2 Liters of daily water intake to support kidney clearance.'
    ],
    specialistId: 'nephrology',
    specialistName: 'General Physician / Diabetologist',
    dietFocus: 'High-fiber greens, lean protein in every meal, avoid sugary beverages & refined white flour.',
    redFlags: 'Seek urgent care for extreme thirst, rapid breathing, confusion, or sudden sweating/shakiness (<70 mg/dL).'
  },
  {
    id: 'cbc-hemoglobin',
    label: 'Complete Blood Count (CBC / Hemoglobin)',
    category: 'Hematology & Nutrition',
    summary:
      'Low hemoglobin or ferritin points toward anemia (commonly iron, B12, or folate deficiency), which explains fatigue, weakness, or shortness of breath on stairs.',
    nextSteps: [
      'Consult a General Physician to confirm anemia type (Iron studies, Vitamin B12, Folate).',
      'Include iron-rich foods (spinach, dates, pomegranate, lentils, lean meat) paired with Vitamin C (lemon/amla) for absorption.',
      'Avoid tea or coffee within 1 hour of iron-rich meals or supplements.',
      'Recheck Hemoglobin after 6–8 weeks of guided supplementation.'
    ],
    specialistId: 'cardiology',
    specialistName: 'General Physician / Hematologist',
    dietFocus: 'Spinach, beetroot, dates, lentils, citrus fruits for Vitamin C absorption.',
    redFlags: 'Seek prompt care for severe dizziness, fainting, chest palpitations, or black stools.'
  },
  {
    id: 'pregnancy-antenatal',
    label: 'Prenatal Ultrasound & Antenatal Panel',
    category: 'Obstetrics & Maternity',
    summary:
      'Antenatal labs check maternal hemoglobin, blood sugar (GCT), thyroid (TSH), blood group/Rh factor, and fetal growth milestones.',
    nextSteps: [
      'Share the scan & lab report with your OB-GYN during your scheduled antenatal visit.',
      'Confirm your Rh blood group status and continue prescribed Folic Acid, Iron, and Calcium.',
      'Follow the Pregnancy Schedule daily hydration target (3.0 Liters) and light approved stretching.',
      'Track baby movements daily after 28 weeks as guided by your obstetrician.'
    ],
    specialistId: 'maternity',
    specialistName: 'OB-GYN & Fetal Medicine Specialist',
    dietFocus: 'Folate-rich greens, dairy/calcium, protein-rich snacks every 3 hours, 3.0L water.',
    redFlags: 'Contact maternity ER immediately for bleeding, fluid leak, severe headache, vision blur, or reduced kicks.'
  }
];

export const DAILY_DIET_SCHEDULE = [
  {
    id: 'meal_1',
    time: '06:30 AM',
    slot: 'Wake-Up Hydration',
    food: '500 ml lukewarm water + 4 soaked almonds & 2 walnuts',
    benefit: 'Kickstarts metabolism, brain alertness & vascular hydration',
    waterLiters: 0.5
  },
  {
    id: 'meal_2',
    time: '08:15 AM',
    slot: 'Balanced Breakfast',
    food: 'Vegetable oats / Idli with sambar + boiled egg or sprouts + green tea',
    benefit: 'Sustained complex carbs, protein & morning gut fiber',
    waterLiters: 0.25
  },
  {
    id: 'meal_3',
    time: '11:00 AM',
    slot: 'Mid-Morning Refresh',
    food: '1 bowl fresh seasonal fruit (papaya/apple/pomegranate) + 500 ml water',
    benefit: 'Antioxidants, potassium for blood pressure & hydration boost',
    waterLiters: 0.5
  },
  {
    id: 'meal_4',
    time: '01:15 PM',
    slot: 'Wholesome Lunch',
    food: 'Brown rice or 2 multigrain rotis, dal/fish/paneer, spinach stir-fry & curd',
    benefit: 'Balanced iron, probiotics, protein & steady afternoon energy',
    waterLiters: 0.5
  },
  {
    id: 'meal_5',
    time: '04:30 PM',
    slot: 'Evening Immunity Snack',
    food: 'Roasted makhana / chana + 500 ml lemon-mint infused water',
    benefit: 'Prevents evening fatigue and avoids refined sugar spikes',
    waterLiters: 0.5
  },
  {
    id: 'meal_6',
    time: '07:45 PM',
    slot: 'Light Heart-Friendly Dinner',
    food: 'Millet khichdi or grilled veggies with soup (2 hrs before sleep)',
    benefit: 'Supports deep restorative sleep & overnight digestion',
    waterLiters: 0.5
  },
  {
    id: 'meal_7',
    time: '09:45 PM',
    slot: 'Pre-Sleep Wind Down',
    food: '250 ml warm turmeric milk or chamomile water + screen-free rest',
    benefit: 'Calms nervous system & prepares circadian sleep cycle',
    waterLiters: 0.25
  }
];

export const PREGNANCY_TRIMESTERS = [
  {
    id: 't1',
    name: '1st Trimester (Weeks 1–12)',
    focus: 'Neural tube development, managing morning nausea & steady folic acid intake',
    waterTarget: 2.8,
    dailyActivities: [
      { id: 'p1_1', time: '07:30 AM', title: 'Dry whole-grain crackers + ginger-lemon sip', type: 'Nausea Relief' },
      { id: 'p1_2', time: '09:00 AM', title: 'Prenatal Folic Acid (400–600 mcg) after breakfast', type: 'Supplement' },
      { id: 'p1_3', time: '11:30 AM', title: '15-minute slow morning walk in fresh air', type: 'Movement' },
      { id: 'p1_4', time: '03:00 PM', title: '30-minute afternoon rest + 500 ml water', type: 'Hydration & Rest' },
      { id: 'p1_5', time: '06:30 PM', title: 'Deep diaphragmatic breathing & gentle neck/back stretch', type: 'Relaxation' }
    ],
    checkups: 'Confirm heartbeat scan (6–8 wks), NT Scan & Double Marker screening (11–13 wks), Blood Group & TSH check.'
  },
  {
    id: 't2',
    name: '2nd Trimester (Weeks 13–27)',
    focus: 'Fetal bone & blood growth, iron/calcium support & active posture care',
    waterTarget: 3.0,
    dailyActivities: [
      { id: 'p2_1', time: '07:00 AM', title: '25-minute prenatal yoga / Cat-Cow & pelvic tilts', type: 'Prenatal Exercise' },
      { id: 'p2_2', time: '09:00 AM', title: 'Iron + Vitamin C fruit (avoid taking iron with milk)', type: 'Nutrition' },
      { id: 'p2_3', time: '01:30 PM', title: 'Calcium-rich lunch + 10-min gentle walk', type: 'Bone Support' },
      { id: 'p2_4', time: '04:30 PM', title: 'Protein snack (paneer/nuts/boiled egg) + 500 ml water', type: 'Fetal Growth' },
      { id: 'p2_5', time: '09:30 PM', title: 'Left-side sleeping posture with knee pillow support', type: 'Sleep Posture' }
    ],
    checkups: 'Anomaly Scan (18–20 wks), Oral Glucose Challenge Test for gestational diabetes (24–28 wks), TT immunization.'
  },
  {
    id: 't3',
    name: '3rd Trimester (Weeks 28–40)',
    focus: 'Fetal weight gain, kick counting, pelvic readiness & delivery preparation',
    waterTarget: 3.2,
    dailyActivities: [
      { id: 'p3_1', time: '08:00 AM', title: 'Small frequent protein breakfast + hydration check', type: 'Energy & Fluid' },
      { id: 'p3_2', time: '10:30 AM', title: 'Daily Fetal Kick Count (aim for 10 movements in 2 hrs)', type: 'Safety Monitoring' },
      { id: 'p3_3', time: '04:00 PM', title: 'Ankle rotations & leg elevation for swelling relief', type: 'Circulation' },
      { id: 'p3_4', time: '06:00 PM', title: 'Pelvic floor (Kegel) & birthing breathing practice', type: 'Labor Prep' },
      { id: 'p3_5', time: '09:00 PM', title: 'Verify hospital bag, reports folder & emergency numbers', type: 'Readiness' }
    ],
    checkups: 'Growth & Doppler Scan (32–36 wks), BP & urine protein checks every 2 weeks, weekly monitoring from Week 36.'
  }
];
