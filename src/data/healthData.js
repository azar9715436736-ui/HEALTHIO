export const ORGAN_PROFILES = [
  {
    id: 'heart',
    label: 'Heart',
    status: 'Optimal Rhythm',
    summary: 'Cardiovascular Telemetry & Circulation',
    metrics: [
      { label: 'Heart Rate', value: '70', unit: 'bpm', trend: '+2% stable' },
      { label: 'Resting HR', value: '63', unit: 'bpm', trend: 'Athletic range' },
      { label: 'Blood Pressure', value: '118/76', unit: 'mmHg', trend: 'Normal' },
      { label: 'SpO2 Saturation', value: '98%', unit: 'O2', trend: 'Optimal' }
    ],
    insight:
      'Regular aerobic movement, balanced sodium intake, and consistent sleep support long-term cardiovascular resilience.'
  },
  {
    id: 'brain',
    label: 'Brain',
    status: 'Focused State',
    summary: 'Neurological Wellness & Sleep Recovery',
    metrics: [
      { label: 'Sleep Quality', value: '86%', unit: 'score', trend: '7h 40m rest' },
      { label: 'Stress Load', value: 'Low', unit: 'HRV', trend: 'Balanced' },
      { label: 'Hydration', value: '2.1', unit: 'L/day', trend: 'On target' },
      { label: 'Focus Index', value: '91', unit: 'pts', trend: '+4% vs avg' }
    ],
    insight:
      'Consistent morning daylight and hydration help regulate circadian rhythms, alertness, and cognitive clarity.'
  },
  {
    id: 'lungs',
    label: 'Lungs',
    status: 'Clear Airflow',
    summary: 'Respiratory Capacity & Oxygenation',
    metrics: [
      { label: 'SpO2 Level', value: '98%', unit: 'O2', trend: 'Normal' },
      { label: 'Resp. Rate', value: '14', unit: 'br/min', trend: 'Steady' },
      { label: 'Air Quality', value: 'Good', unit: 'AQI 28', trend: 'Low irritant' },
      { label: 'VO2 Trend', value: '42', unit: 'ml/kg', trend: 'Improving' }
    ],
    insight:
      'Deep diaphragmatic breathing and avoiding secondhand smoke or fine dust support healthy lung capacity.'
  },
  {
    id: 'stomach',
    label: 'Stomach',
    status: 'Balanced',
    summary: 'Digestive Comfort & Metabolic Health',
    metrics: [
      { label: 'Fasting Glucose', value: '92', unit: 'mg/dL', trend: 'Normal' },
      { label: 'Fiber Intake', value: '26', unit: 'g/day', trend: 'Good' },
      { label: 'Meal Timing', value: 'Regular', unit: '3x/day', trend: 'Consistent' },
      { label: 'Water Balance', value: '88%', unit: 'goal', trend: 'Hydrated' }
    ],
    insight:
      'Fiber-rich whole foods, slower meals, and adequate water intake assist healthy digestion and steady energy.'
  },
  {
    id: 'all',
    label: 'Full Body',
    status: 'All Systems Nominal',
    summary: 'Holistic Daily Wellness Snapshot',
    metrics: [
      { label: 'Heart Rate', value: '70', unit: 'bpm', trend: 'Normal' },
      { label: 'Blood Glucose', value: '96', unit: 'mg/dL', trend: 'Balanced' },
      { label: 'SpO2 Saturation', value: '98%', unit: 'O2', trend: 'Optimal' },
      { label: 'Daily Steps', value: '8,420', unit: 'steps', trend: '84% goal' }
    ],
    insight:
      'All sample wellness indicators are within typical educational reference ranges. Consult a clinician for personal health metrics.'
  }
];

export const VITALS_TREND_SERIES = [
  { time: '06:00', hr: 62, spo2: 98, stress: 22 },
  { time: '09:00', hr: 74, spo2: 98, stress: 36 },
  { time: '12:00', hr: 78, spo2: 97, stress: 42 },
  { time: '15:00', hr: 72, spo2: 99, stress: 31 },
  { time: '18:00', hr: 84, spo2: 98, stress: 45 },
  { time: '21:00', hr: 68, spo2: 99, stress: 24 }
];

export const MEDICINES_DATABASE = [
  {
    id: 'paracetamol',
    name: 'Paracetamol (Acetaminophen)',
    category: 'Pain & Fever Relief',
    availability: 'Over-the-Counter (OTC)',
    purpose:
      'Commonly used to help reduce mild-to-moderate pain (such as headaches, muscle aches, or toothaches) and lower fever.',
    sideEffects: [
      'Generally well tolerated when used as directed on packaging',
      'Occasional mild nausea or stomach upset',
      'Rare allergic skin rash'
    ],
    precautions: [
      'Exceeding the maximum daily limit stated on product labels can cause serious liver injury.',
      'Check other cold, flu, or pain products carefully so you do not accidentally double up on acetaminophen.',
      'Consult a doctor before use if you have liver disease or consume alcohol regularly.'
    ],
    interactions: [
      'Other acetaminophen-containing combination medicines (cold/flu remedies)',
      'Warfarin (blood thinner) with frequent or high-amount use',
      'Alcohol (increases risk of liver strain)'
    ],
    guidance:
      'Always read the package label and consult a licensed pharmacist or physician regarding safe usage for your age, weight, and medical history.'
  },
  {
    id: 'ibuprofen',
    name: 'Ibuprofen',
    category: 'NSAID / Anti-inflammatory',
    availability: 'Over-the-Counter / Prescription',
    purpose:
      'A nonsteroidal anti-inflammatory drug (NSAID) used to ease inflammation, swelling, joint pain, menstrual cramps, and fever.',
    sideEffects: [
      'Stomach discomfort, heartburn, or mild nausea',
      'Dizziness or mild headache',
      'Possible fluid retention with prolonged use'
    ],
    precautions: [
      'Often recommended to be taken with food or milk to reduce stomach irritation.',
      'Avoid if you have active stomach ulcers, severe kidney disease, or a history of NSAID-triggered asthma.',
      'Use caution during pregnancy, especially in the third trimester—always verify with an OB-GYN or doctor.'
    ],
    interactions: [
      'Aspirin and other NSAIDs (naproxen, diclofenac)',
      'Blood thinners (anticoagulants) and certain blood pressure medicines (ACE inhibitors)',
      'Lithium or corticosteroids'
    ],
    guidance:
      'Speak with a pharmacist or doctor before starting ibuprofen if you take daily medications or have kidney, heart, or stomach conditions.'
  },
  {
    id: 'metformin',
    name: 'Metformin',
    category: 'Blood Sugar Management',
    availability: 'Prescription Only',
    purpose:
      'A first-line prescription medication commonly prescribed to help manage blood glucose levels in adults with type 2 diabetes.',
    sideEffects: [
      'Digestive symptoms such as bloating, mild nausea, or loose stools (often early on)',
      'Metallic taste in the mouth',
      'Long-term use may lower vitamin B12 levels'
    ],
    precautions: [
      'Only use under ongoing supervision by your prescribing physician with periodic kidney and B12 checks.',
      'Inform your care team before medical imaging scans that require iodinated contrast dye.',
      'Seek prompt medical attention for unusual severe fatigue, muscle pain, or rapid breathing.'
    ],
    interactions: [
      'Iodinated contrast agents used in certain CT/X-ray procedures',
      'Excessive alcohol intake (increases risk of lactic acidosis)',
      'Certain diuretics or steroids that alter blood sugar'
    ],
    guidance:
      'Never start, stop, or adjust prescription diabetes therapy without speaking directly with your prescribing clinician.'
  },
  {
    id: 'amoxicillin',
    name: 'Amoxicillin',
    category: 'Penicillin Antibiotic',
    availability: 'Prescription Only',
    purpose:
      'A penicillin-class antibiotic prescribed by doctors to treat specific bacterial infections such as ear, throat, or urinary infections. It does not treat viral illnesses like the common cold or flu.',
    sideEffects: [
      'Mild diarrhea or stomach upset',
      'Nausea',
      'Mild skin rash (report rashes to a clinician promptly to rule out allergy)'
    ],
    precautions: [
      'Do not use if you have a known penicillin or beta-lactam antibiotic allergy.',
      'Completing the full prescribed course helps prevent recurring infection and antibiotic resistance.',
      'Seek urgent care if hives, facial swelling, or breathing difficulty occurs.'
    ],
    interactions: [
      'Methotrexate and certain gout medications (allopurinol may increase rash risk)',
      'Oral anticoagulants (may require closer monitoring)',
      'Live bacterial vaccines (discuss timing with a pharmacist)'
    ],
    guidance:
      'Antibiotics require a clinician evaluation to confirm a bacterial cause. Never take leftover antibiotics or share prescriptions.'
  },
  {
    id: 'cetirizine',
    name: 'Cetirizine',
    category: 'Second-Generation Antihistamine',
    availability: 'Over-the-Counter (OTC)',
    purpose:
      'Used to relieve allergy symptoms such as sneezing, runny nose, itchy watery eyes, and mild hives.',
    sideEffects: [
      'Mild drowsiness in some individuals (less than older antihistamines)',
      'Dry mouth',
      'Mild fatigue'
    ],
    precautions: [
      'Observe how it affects your alertness before driving or operating machinery.',
      'Consult a healthcare professional if you have reduced kidney function.',
      'Seek emergency care if allergic swelling involves the lips, tongue, or throat.'
    ],
    interactions: [
      'Alcohol or sedating medications (may increase drowsiness)',
      'Other antihistamines (avoid combining without pharmacist guidance)'
    ],
    guidance:
      'A pharmacist can help you compare non-drowsy allergy options and check compatibility with your existing routine.'
  },
  {
    id: 'omeprazole',
    name: 'Omeprazole',
    category: 'Proton Pump Inhibitor (PPI)',
    availability: 'OTC / Prescription',
    purpose:
      'Reduces stomach acid production and is used for frequent heartburn, acid reflux (GERD), and certain stomach ulcer conditions.',
    sideEffects: [
      'Headache or mild abdominal discomfort',
      'Nausea or constipation',
      'Long-term daily use may affect magnesium or vitamin B12 absorption'
    ],
    precautions: [
      'Not intended for immediate relief of sudden chest discomfort—chest pain should always be evaluated medically.',
      'Consult a doctor if heartburn lasts longer than two weeks or is accompanied by difficulty swallowing or unexplained weight loss.'
    ],
    interactions: [
      'Clopidogrel (antiplatelet medication—important interaction to review with a doctor)',
      'Certain antifungal medications and iron supplements (absorption depends on stomach acid)'
    ],
    guidance:
      'Check with a physician or pharmacist before using acid-suppressing medicines long-term or alongside heart medications.'
  },
  {
    id: 'atorvastatin',
    name: 'Atorvastatin',
    category: 'Cholesterol / Statin',
    availability: 'Prescription Only',
    purpose:
      'A prescription statin medicine used alongside healthy lifestyle habits to lower LDL ("bad") cholesterol and support cardiovascular risk reduction.',
    sideEffects: [
      'Mild muscle aches or joint stiffness',
      'Digestive upset',
      'Occasional mild elevation in liver enzymes (monitored via blood tests)'
    ],
    precautions: [
      'Report unexplained severe muscle pain, tenderness, or dark urine to a doctor promptly.',
      'Avoid large quantities of grapefruit juice, which can alter how the body processes the medicine.',
      'Not recommended during pregnancy or breastfeeding.'
    ],
    interactions: [
      'Grapefruit products in large amounts',
      'Certain antibiotics (e.g., clarithromycin) and antifungals',
      'Cyclosporine or select cholesterol-lowering fibrates'
    ],
    guidance:
      'Continue regular follow-up lab checks and consult your doctor before changing any cholesterol medication.'
  },
  {
    id: 'salbutamol',
    name: 'Salbutamol (Albuterol)',
    category: 'Bronchodilator Inhaler',
    availability: 'Prescription Only',
    purpose:
      'A fast-acting bronchodilator prescribed to relax airway muscles and ease acute wheezing or shortness of breath in asthma or airway conditions.',
    sideEffects: [
      'Temporary mild hand tremor or jitteriness',
      'Faster heartbeat right after inhalation',
      'Throat irritation'
    ],
    precautions: [
      'Needing a rescue inhaler more often than your action plan indicates is a sign to contact your clinician promptly.',
      'If breathing difficulty worsens rapidly or inhaler relief does not occur, seek emergency medical care immediately.'
    ],
    interactions: [
      'Certain beta-blockers (can counteract bronchodilator effects)',
      'Excess caffeine or other stimulant medications (may increase jitteriness)'
    ],
    guidance:
      'Ask a pharmacist or respiratory nurse to review your inhaler technique and follow your personalized asthma/airway action plan.'
  }
];

export const HEALTH_EDUCATION_TOPICS = [
  {
    id: 'blood-pressure',
    tag: 'Cardiology Basics',
    readTime: '4 min read',
    title: 'Understanding Blood Pressure Numbers',
    summary:
      'Learn what systolic (top) and diastolic (bottom) pressure indicate, why resting readings vary, and everyday habits that support vascular health.',
    keyPoints: [
      'Systolic pressure measures force when the heart beats; diastolic measures force between beats.',
      'Single high readings after stress or caffeine do not equal a diagnosis—clinicians look at trends.',
      'Consistent sleep, balanced potassium/sodium intake, and regular brisk walking help support healthy ranges.'
    ]
  },
  {
    id: 'when-urgent-care',
    tag: 'Safety & Triage',
    readTime: '3 min read',
    title: 'When Symptoms Need Urgent Medical Care',
    summary:
      'Recognizing warning signs that should bypass self-care and prompt immediate emergency evaluation.',
    keyPoints: [
      'Chest pressure, pain spreading to arm/jaw, or sudden shortness of breath.',
      'Facial drooping, sudden one-sided weakness, or slurred speech (FAST stroke signs).',
      'Severe allergic reactions with swelling of lips/tongue, high fever with stiff neck, or confusion.'
    ]
  },
  {
    id: 'antibiotic-stewardship',
    tag: 'Medication Literacy',
    readTime: '4 min read',
    title: 'Viral vs. Bacterial Infections Explained',
    summary:
      'Why antibiotics treat bacteria rather than viruses like common colds, and how proper medication use protects everyone.',
    keyPoints: [
      'Antibiotics target bacterial cell structures and have no effect on respiratory viruses.',
      'Rest, fluids, and clinician-approved symptom relief support viral recovery.',
      'Taking prescribed antibiotics only when indicated helps preserve their effectiveness.'
    ]
  },
  {
    id: 'sleep-circadian',
    tag: 'Preventive Wellness',
    readTime: '5 min read',
    title: 'Sleep Architecture & Metabolic Recovery',
    summary:
      'How deep sleep and REM cycles regulate immune function, memory consolidation, and next-day blood sugar balance.',
    keyPoints: [
      'Consistent wake times anchor your circadian clock even more strongly than bedtime.',
      'Cool, dark bedrooms and limiting bright screens 45 minutes before bed improve sleep onset.',
      'Persistent loud snoring or daytime exhaustion should be discussed with a doctor.'
    ]
  }
];

export const MEDICAL_GLOSSARY = [
  {
    term: 'Hypertension',
    plainEnglish: 'Persistently elevated blood pressure inside the arteries over multiple readings.',
    context: 'Often has no obvious symptoms, which is why routine blood pressure checks are valuable.'
  },
  {
    term: 'HbA1c (Glycated Hemoglobin)',
    plainEnglish: 'A blood test reflecting your average blood sugar levels over roughly the past 2–3 months.',
    context: 'Used by clinicians for diabetes screening and long-term blood sugar tracking.'
  },
  {
    term: 'Bradycardia / Tachycardia',
    plainEnglish: 'Bradycardia means a slower-than-typical heart rate (<60 bpm); tachycardia means a faster rate (>100 bpm at rest).',
    context: 'Athletes can naturally have resting bradycardia, while exercise or fever causes temporary tachycardia.'
  },
  {
    term: 'NSAID',
    plainEnglish: 'Nonsteroidal Anti-Inflammatory Drug — medicines like ibuprofen that reduce pain, fever, and swelling.',
    context: 'Can irritate the stomach lining if overused; always check with a pharmacist if you have kidney or stomach issues.'
  },
  {
    term: 'SpO2 (Oxygen Saturation)',
    plainEnglish: 'The percentage of oxygen-carrying hemoglobin in your blood, commonly checked with a fingertip pulse oximeter.',
    context: 'Typical resting values at sea level are generally around 95%–100%.'
  },
  {
    term: 'Antipyretic',
    plainEnglish: 'A medicine or measure designed to help lower an elevated body temperature (fever).',
    context: 'Fever itself is often part of the body’s natural immune response.'
  }
];

export const INITIAL_REMINDERS = [
  {
    id: 'rem_1',
    title: 'Morning Hydration (500 ml Water)',
    category: 'Wellness',
    time: '08:00 AM',
    day: 'Mon',
    note: 'Start the day hydrated before coffee',
    completed: true
  },
  {
    id: 'rem_2',
    title: 'Vitamin D3 Supplement (Doctor Recommended)',
    category: 'Supplement',
    time: '09:30 AM',
    day: 'Mon',
    note: 'Take alongside breakfast',
    completed: false
  },
  {
    id: 'rem_3',
    title: 'Afternoon Posture & 10-Min Walk',
    category: 'Activity',
    time: '03:00 PM',
    day: 'Tue',
    note: 'Cardiovascular movement break',
    completed: false
  },
  {
    id: 'rem_4',
    title: 'Annual Blood Pressure & Lipid Checkup',
    category: 'Appointment',
    time: '10:30 AM',
    day: 'Thu',
    note: 'Primary Care Clinic — Bring med list',
    completed: false
  }
];

export const INITIAL_CONVERSATIONS = [
  {
    id: 'conv_1',
    title: 'Understanding Blood Pressure Readings',
    updatedAt: 'Today, 09:15 AM',
    messages: [
      {
        id: 'm_1',
        role: 'user',
        text: 'What does a blood pressure reading of 118/76 mean?'
      },
      {
        id: 'm_2',
        role: 'assistant',
        text: 'A blood pressure reading has two numbers: **118** is the systolic pressure (the pressure in your arteries when your heart beats) and **76** is the diastolic pressure (the pressure when your heart rests between beats).\n\nFor most adults, a resting reading below 120/80 mmHg is generally considered within the typical normal range. Because blood pressure fluctuates throughout the day with activity, stress, and caffeine, clinicians look at multiple resting readings over time rather than a single number.',
        whenToSeekCare:
          'Seek urgent medical care if a very high reading (such as ≥180/120 mmHg) happens alongside chest pain, shortness of breath, vision changes, or severe headache.',
        questionsForDoctor: [
          'How often should I check my blood pressure at home?',
          'Are there specific lifestyle targets you recommend for my baseline?'
        ]
      }
    ]
  },
  {
    id: 'conv_2',
    title: 'Headache & Hydration Awareness',
    updatedAt: 'Yesterday',
    messages: [
      {
        id: 'm_3',
        role: 'user',
        text: 'Why do I sometimes get mild afternoon headaches at my desk?'
      },
      {
        id: 'm_4',
        role: 'assistant',
        text: 'Mild afternoon headaches are frequently associated with everyday factors like **dehydration**, **eye strain from continuous screen focus**, **neck/shoulder tension**, skipped meals, or caffeine withdrawal.\n\nTaking regular screen breaks (20-20-20 rule), staying hydrated, and adjusting ergonomic posture often help prevent tension-type headaches—though only a healthcare professional can evaluate recurring headaches.',
        whenToSeekCare:
          'Seek immediate emergency attention for a sudden "thunderclap" severe headache, headache with fever and stiff neck, confusion, vision loss, or headache after a head injury.',
        questionsForDoctor: [
          'Could my headaches be tension-related or migraines?',
          'Would keeping a headache and hydration diary help our next visit?'
        ]
      }
    ]
  }
];
