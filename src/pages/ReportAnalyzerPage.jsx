import React, { useState } from 'react';
import {
  FileSearch,
  UploadCloud,
  CheckCircle2,
  Circle,
  Stethoscope,
  MapPin,
  Bot,
  AlertTriangle,
  Utensils,
  FileText
} from 'lucide-react';
import { REPORT_ANALYSIS_PRESETS } from '../data/clinicalNetworkData';

export default function ReportAnalyzerPage({ onOpenHospitalSpecialty, onAskCopilot }) {
  const [selectedPresetId, setSelectedPresetId] = useState(REPORT_ANALYSIS_PRESETS[0].id);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [customNotes, setCustomNotes] = useState('');
  const [analyzedResult, setAnalyzedResult] = useState(REPORT_ANALYSIS_PRESETS[0]);
  const [checkedSteps, setCheckedSteps] = useState({});

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(`${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`);

    // Auto-detect matching preset from filename keywords
    const lower = file.name.toLowerCase();
    let matched = REPORT_ANALYSIS_PRESETS[0];
    if (/sugar|glucose|hba1c|diab/i.test(lower)) matched = REPORT_ANALYSIS_PRESETS[1];
    else if (/cbc|blood|hemo|anemia/i.test(lower)) matched = REPORT_ANALYSIS_PRESETS[2];
    else if (/preg|scan|ultra|antenatal|ob/i.test(lower)) matched = REPORT_ANALYSIS_PRESETS[3];

    setSelectedPresetId(matched.id);
    setAnalyzedResult(matched);
    setCheckedSteps({});
  };

  const handleRunAnalysis = (e) => {
    e.preventDefault();
    const text = customNotes.toLowerCase();
    let chosen = REPORT_ANALYSIS_PRESETS.find((p) => p.id === selectedPresetId) || REPORT_ANALYSIS_PRESETS[0];

    if (text.includes('sugar') || text.includes('hba1c') || text.includes('glucose')) {
      chosen = REPORT_ANALYSIS_PRESETS[1];
    } else if (text.includes('hemoglobin') || text.includes('cbc') || text.includes('anemia')) {
      chosen = REPORT_ANALYSIS_PRESETS[2];
    } else if (text.includes('pregnant') || text.includes('ultrasound') || text.includes('trimester')) {
      chosen = REPORT_ANALYSIS_PRESETS[3];
    } else if (text.includes('ecg') || text.includes('cholesterol') || text.includes('ldl') || text.includes('heart')) {
      chosen = REPORT_ANALYSIS_PRESETS[0];
    }

    setAnalyzedResult(chosen);
    setCheckedSteps({});
  };

  const toggleStep = (idx) => {
    setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="glass-card" style={{ padding: 24 }}>
        <span className="badge" style={{ marginBottom: 8 }}>
          <FileSearch size={13} /> MEDICAL REPORT SUBMISSION & NEXT-STEP GUIDE
        </span>
        <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 700 }}>
          Submit Your Medical Report — Know Exactly What To Do Next
        </h1>
        <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Upload a lab report, ECG, scan PDF/image, or paste key values below to generate your
          clear next-step action checklist, specialist recommendation, and diet guidance.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
          gap: 20,
          alignItems: 'start'
        }}
      >
        {/* Left: Upload & Submit Form */}
        <form
          onSubmit={handleRunAnalysis}
          className="glass-card"
          style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 15 }}
        >
          <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>Submit Report</h2>

          <label
            style={{
              border: '2px dashed var(--border-strong)',
              borderRadius: 'var(--radius-md)',
              padding: '24px 16px',
              textAlign: 'center',
              background: 'var(--accent-soft)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8
            }}
          >
            <UploadCloud size={28} color="var(--accent-primary)" />
            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
              {uploadedFileName ? uploadedFileName : 'Click to Upload Lab Report (PDF, PNG, JPG, TXT)'}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              Processed securely on-device inside your clinical session
            </div>
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.txt,.csv"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </label>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 6 }}>
              Report Category
            </label>
            <select
              className="input-field"
              value={selectedPresetId}
              onChange={(e) => {
                setSelectedPresetId(e.target.value);
                const found = REPORT_ANALYSIS_PRESETS.find((p) => p.id === e.target.value);
                if (found) setAnalyzedResult(found);
              }}
            >
              {REPORT_ANALYSIS_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 6 }}>
              Key Report Findings / Lab Numbers (Optional)
            </label>
            <textarea
              rows={3}
              className="input-field"
              placeholder="e.g., LDL 155 mg/dL, HbA1c 6.8%, Hemoglobin 10.4 g/dL, or symptoms..."
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            <FileText size={16} /> Generate What-To-Do-Next Plan
          </button>
        </form>

        {/* Right: Structured "What To Do Next" Action Plan */}
        <div className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <span className="badge badge-success">{analyzedResult.category}</span>
              <h2 style={{ margin: '8px 0 0', fontSize: '1.18rem', fontWeight: 700 }}>
                Recommended Next Steps
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenHospitalSpecialty(analyzedResult.specialistId)}
              className="btn btn-crimson btn-sm"
            >
              <MapPin size={14} /> Find Specialist on Map
            </button>
          </div>

          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {analyzedResult.summary}
          </p>

          {/* Interactive Next-Steps Checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {analyzedResult.nextSteps.map((step, idx) => {
              const done = Boolean(checkedSteps[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleStep(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    padding: '11px 13px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    textAlign: 'left',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    opacity: done ? 0.65 : 1
                  }}
                >
                  {done ? (
                    <CheckCircle2 size={18} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <Circle size={18} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span style={{ fontSize: '0.84rem', textDecoration: done ? 'line-through' : 'none' }}>
                    {step}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Specialist & Diet Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
            <div style={{ padding: 13, borderRadius: 'var(--radius-md)', background: 'var(--bg-pill)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-primary)', marginBottom: 4 }}>
                <Stethoscope size={13} style={{ verticalAlign: 'middle' }} /> Doctor to Consult
              </div>
              <div style={{ fontSize: '0.82rem' }}>{analyzedResult.specialistName}</div>
            </div>

            <div style={{ padding: 13, borderRadius: 'var(--radius-md)', background: 'var(--bg-pill)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-secondary)', marginBottom: 4 }}>
                <Utensils size={13} style={{ verticalAlign: 'middle' }} /> Nutrition Focus
              </div>
              <div style={{ fontSize: '0.82rem' }}>{analyzedResult.dietFocus}</div>
            </div>
          </div>

          {/* Red Flag Alert */}
          <div
            style={{
              padding: '12px 14px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(225, 29, 72, 0.12)',
              border: '1px solid rgba(225, 29, 72, 0.35)',
              fontSize: '0.8rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 9
            }}
          >
            <AlertTriangle size={17} color="#fb7185" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong style={{ color: '#fb7185' }}>Urgent Warning Signs:</strong> {analyzedResult.redFlags}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onAskCopilot(
                `I submitted a ${analyzedResult.label}${
                  customNotes ? ` with values: ${customNotes}` : ''
                }. What questions should I ask my ${analyzedResult.specialistName}?`
              )
            }
            className="btn btn-secondary"
          >
            <Bot size={16} /> Discuss This Report in Right-Side AI Copilot
          </button>
        </div>
      </div>
    </div>
  );
}
