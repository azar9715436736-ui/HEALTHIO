import { MEDICINES_DATABASE, MEDICAL_GLOSSARY } from '../data/healthData';

const RED_FLAG_PATTERNS = [
  /chest\s*pain/i,
  /chest\s*pressure/i,
  /can'?t\s*breathe/i,
  /shortness\s*of\s*breath/i,
  /difficulty\s*breathing/i,
  /slurred\s*speech/i,
  /face\s*droop/i,
  /one[-\s]*sided\s*weakness/i,
  /numbness\s*on\s*one\s*side/i,
  /severe\s*allergic/i,
  /anaphylaxis/i,
  /swelling\s*(of\s*)?(lips|tongue|throat)/i,
  /suicid/i,
  /self[-\s]*harm/i,
  /unconscious/i,
  /fainting/i
];

export function hasRedFlagSymptoms(query) {
  return RED_FLAG_PATTERNS.some((pattern) => pattern.test(query));
}

/**
 * Generates an evidence-aligned, non-diagnostic AI Health Copilot response.
 * Connects to VITE_AI_API_URL when configured, with local clinical guidance engine fallback.
 */
export async function generateHealthCopilotReply(userPrompt) {
  const clean = userPrompt.trim();
  const lower = clean.toLowerCase();

  const apiUrl = import.meta.env?.VITE_AI_API_URL;
  if (apiUrl) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: clean })
      });
      if (response.ok) {
        const data = await response.json();
        return { ...data, source: 'live-gateway' };
      }
    } catch {
      // Fallback to local clinical guidance engine
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 550));

  // 1. Emergency Red Flag Safety Gate
  if (hasRedFlagSymptoms(clean)) {
    return {
      isEmergency: true,
      source: 'clinical-safety-engine',
      text: 'Your message describes symptoms that **may require urgent emergency care**. Please seek immediate in-person medical evaluation — call emergency services (108 / 112 / 911) or visit the nearest 24/7 Emergency & Cardiac center on the Hospital Map right away.',
      whenToSeekCare:
        'Do not delay if you experience chest pressure, breathing trouble, FAST stroke signs (Face drooping, Arm weakness, Speech difficulty), severe allergic swelling, or fainting.',
      questionsForDoctor: [
        'Share exact symptom start time and current medications with the emergency care team.'
      ]
    };
  }

  // 2. Medicine Lookup
  const matchedMed = MEDICINES_DATABASE.find(
    (med) =>
      lower.includes(med.name.toLowerCase().split(' ')[0]) ||
      lower.includes(med.id.toLowerCase())
  );

  if (matchedMed) {
    return {
      isEmergency: false,
      source: 'clinical-safety-engine',
      text: `Clinical Safety Summary for **${matchedMed.name}** (*${matchedMed.category}* — ${matchedMed.availability}):\n\n• **Purpose:** ${matchedMed.purpose}\n• **Common Side Effects:** ${matchedMed.sideEffects.join('; ')}.\n• **Key Precautions:** ${matchedMed.precautions[0]}\n• **Interactions:** May interact with ${matchedMed.interactions[0]}.`,
      whenToSeekCare:
        'Seek immediate care for allergy signs (rash, hives, facial swelling, or wheezing). Always verify dosing with your prescribing doctor or pharmacist.',
      questionsForDoctor: [
        `Is ${matchedMed.name.split(' ')[0]} safe alongside my current prescriptions and supplements?`,
        'What follow-up tests or warning signs should I monitor?'
      ]
    };
  }

  // 3. Medical Report & Lab Values
  if (/report|lab|cbc|hemoglobin|cholesterol|ldl|thyroid|tsh|creatinine|ecg|echo/i.test(clean)) {
    return {
      isEmergency: false,
      source: 'clinical-safety-engine',
      text: 'When reviewing a **medical report**, always focus on three things:\n\n1. **Flagged Out-of-Range Values** (High/Low markers compared to the lab reference range).\n2. **Symptom Correlation** (How you feel physically alongside the lab numbers).\n3. **Specialist Follow-Up** (Cardiology for ECG/Lipids, Endocrinology for HbA1c/TSH, General Physician for CBC).\n\nYou can also upload your report inside the **Report Analyzer** page on the left menu for a full step-by-step action checklist.',
      whenToSeekCare:
        'Contact your physician promptly if your report shows critically abnormal values (very high glucose, severe anemia, or abnormal ECG findings).',
      questionsForDoctor: [
        'Which specific value in my report needs priority attention first?',
        'Do I need a repeat test or specialist referral?'
      ]
    };
  }

  // 4. Blood Donation & Blood Group Compatibility
  if (/blood|donate|donation|a\+|o\+|b\+|ab\+|platelet/i.test(clean)) {
    return {
      isEmergency: false,
      source: 'clinical-safety-engine',
      text: '**Blood Donation & Compatibility Guide:**\n\n• **O-** is the universal red-cell donor; **AB+** is the universal red-cell recipient.\n• **A+** patients can receive **A+, A-, O+, and O-** blood.\n• Healthy adults aged 18–65 (≥50 kg, hemoglobin ≥12.5 g/dL) can safely donate whole blood every 3–4 months.\n\nUse the **Blood Donation Alerts** tab on the left menu to broadcast an urgent blood request or pledge to donate to matching profiles nearby.',
      whenToSeekCare:
        'In life-threatening hemorrhage or emergency transfusion needs, immediately transport the patient to the nearest hospital blood bank & trauma center.',
      questionsForDoctor: [
        'Am I eligible to donate blood given my current hemoglobin and medications?',
        'Which certified hospital blood bank is closest to my area?'
      ]
    };
  }

  // 5. Pregnancy & Maternal Wellness
  if (/pregnan|trimester|folic|iron|maternity|baby|fetal/i.test(clean)) {
    return {
      isEmergency: false,
      source: 'clinical-safety-engine',
      text: '**Maternal & Pregnancy Care Guidance:**\n\n• **Daily Essentials:** Prenatal folic acid/iron/calcium (as prescribed by your OB-GYN), **2.8–3.2 Liters** of water daily, protein-rich small frequent meals, and gentle walking or prenatal stretching.\n• **Tracking:** Open the **Pregnancy Schedule** tab on the left menu for your week-by-week activity, nutrition, and antenatal checkup timeline.',
      whenToSeekCare:
        'Contact your OB-GYN or maternity hospital immediately for vaginal bleeding, severe abdominal pain, sudden swelling of face/hands, severe headache/vision blur, or noticeably reduced fetal movements.',
      questionsForDoctor: [
        'Are my prenatal supplements and hemoglobin levels on track for this trimester?',
        'Which exercises are safest for my current pregnancy week?'
      ]
    };
  }

  // 6. Diet, Hydration & Daily Schedule
  if (/water|hydrat|diet|food|eat|meal|litre|liter/i.test(clean)) {
    return {
      isEmergency: false,
      source: 'clinical-safety-engine',
      text: '**Daily Nutrition & Hydration Formula:**\n\n• **Hydration Target:** Most healthy adults benefit from **2.5 to 3.5 Liters** of water spaced evenly through the day (start with 500 ml on waking).\n• **Balanced Plate:** Fill half your plate with leafy/colorful vegetables, one quarter with lean protein (dal, fish, eggs, tofu, paneer), and one quarter with whole grains (millets, brown rice, oats).\n\nTrack your liters and turn on daily meal/water alerts in the **Daily Diet & Water** section on the left menu.',
      whenToSeekCare:
        'Consult your physician or nephrologist before increasing water intake if you have heart failure, severe kidney disease, or fluid-restriction orders.',
      questionsForDoctor: [
        'What daily fluid and sodium target is ideal for my health profile?',
        'Are there specific foods I should prioritize or avoid with my current medicines?'
      ]
    };
  }

  // 7. Hospital / Heart Specialist
  if (/heart|cardio|hospital|specialist|doctor|neuro|ortho/i.test(clean)) {
    return {
      isEmergency: false,
      source: 'clinical-safety-engine',
      text: 'You can locate top-rated **Heart, Brain, Orthopedic, Maternity, Kidney, and Emergency specialists** on our live **Hospital & Doctor Map** (left menu).\n\nFilter by your medical concern (e.g., *Heart & Cardiology*), inspect each hospital pin on OpenStreetMap, view specialist doctors by name and timings, and book a consultation directly.',
      whenToSeekCare:
        'For acute chest discomfort, palpitations with dizziness, or neurological weakness, proceed immediately to the nearest 24/7 Emergency Center.',
      questionsForDoctor: [
        'Which diagnostic screening (ECG, Echo, Lipid profile) should I complete before my specialist visit?',
        'What lifestyle adjustments support my long-term recovery?'
      ]
    };
  }

  // 8. Medical Glossary Match
  const matchedTerm = MEDICAL_GLOSSARY.find((item) =>
    lower.includes(item.term.toLowerCase().split(' ')[0])
  );
  if (matchedTerm) {
    return {
      isEmergency: false,
      source: 'clinical-safety-engine',
      text: `**${matchedTerm.term}** in clear language:\n\n${matchedTerm.plainEnglish}\n\n*Clinical Context:* ${matchedTerm.context}`,
      whenToSeekCare:
        'Always review diagnostic terms and lab readings with the ordering physician.',
      questionsForDoctor: [
        `How does ${matchedTerm.term} relate to my personal health baseline?`,
        'How frequently should we monitor this?'
      ]
    };
  }

  if (/fever|temperature|chills/i.test(clean)) {
    return {
      isEmergency: false,
      source: 'clinical-safety-engine',
      text: 'A **fever** (≥100.4°F / 38°C) typically reflects an active immune response to a viral or bacterial trigger. Prioritize rest, oral hydration (water/ORS), and temperature monitoring.',
      whenToSeekCare:
        'Seek prompt medical attention if fever exceeds 103°F (39.4°C), lasts beyond 3 days, or occurs with stiff neck, rash, confusion, or breathing difficulty.',
      questionsForDoctor: [
        'Does this fever pattern suggest a viral illness or require bacterial testing?',
        'Which fever reducer is safest for my profile?'
      ]
    };
  }

  if (/headache|migraine|sleep|tired|fatigue/i.test(clean)) {
    return {
      isEmergency: false,
      source: 'clinical-safety-engine',
      text: 'Headaches and daytime fatigue are frequently linked to dehydration, screen strain, irregular sleep timing, stress, or nutritional/iron/thyroid factors. Consistent sleep hours and meeting your daily liter target often ease tension symptoms.',
      whenToSeekCare:
        'Seek urgent evaluation for a sudden severe headache, fever with neck stiffness, vision/speech changes, or fatigue lasting over 2 weeks.',
      questionsForDoctor: [
        'Would checking iron, Vitamin B12, D3, or thyroid levels help explain my tiredness?',
        'What preventive routine suits my symptom pattern?'
      ]
    };
  }

  // Default Structured Clinical Guidance
  return {
    isEmergency: false,
    source: 'clinical-safety-engine',
    text: `I have reviewed your query: **"${clean}"**.\n\nHEALTHIO AI Copilot can guide you on:\n• **Specialist Hospitals & Doctors** by condition (Heart, Neuro, Ortho, Kidney, Maternity)\n• **Medical Report Next Steps** (upload lab results in Report Analyzer)\n• **Blood Group Alerts & Compatibility**\n• **Daily Diet, Water Liters & Pregnancy Schedules**\n• **Medicine Safety & Interactions**`,
    whenToSeekCare:
      'If symptoms are severe, sudden, or worsening rapidly, please contact your physician or visit the nearest emergency center on the Hospital Map.',
    questionsForDoctor: [
      'What screening or follow-up evaluation fits my symptoms and profile?',
      'Which daily diet, hydration, or medication precautions should I follow?'
    ]
  };
}
