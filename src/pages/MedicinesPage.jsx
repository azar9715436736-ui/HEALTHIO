import React, { useMemo, useState } from 'react';
import {
  Search,
  Pill,
  AlertTriangle,
  ShieldCheck,
  Repeat,
  Stethoscope,
  Sparkles
} from 'lucide-react';
import MedicalDisclaimerBanner from '../components/common/MedicalDisclaimerBanner';
import { MEDICINES_DATABASE } from '../data/healthData';

const CATEGORIES = ['All', 'Over-the-Counter', 'Prescription Only'];

export default function MedicinesPage({ initialQuery = '', onAskAboutMedicine }) {
  const [query, setQuery] = useState(initialQuery);
  const [filterType, setFilterType] = useState('All');
  const [selectedId, setSelectedId] = useState(MEDICINES_DATABASE[0].id);

  const filteredMedicines = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MEDICINES_DATABASE.filter((med) => {
      const matchesCategory =
        filterType === 'All' ||
        (filterType === 'Over-the-Counter' && med.availability.toLowerCase().includes('otc')) ||
        (filterType === 'Prescription Only' &&
          med.availability.toLowerCase().includes('prescription'));

      const matchesQuery =
        !q ||
        med.name.toLowerCase().includes(q) ||
        med.category.toLowerCase().includes(q) ||
        med.purpose.toLowerCase().includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [query, filterType]);

  const activeMedicine =
    filteredMedicines.find((m) => m.id === selectedId) ||
    filteredMedicines[0] ||
    MEDICINES_DATABASE[0];

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Hero Banner (Matches Reference Bottom-Right "CheckMeds." Blue-to-Teal Hub) */}
      <section
        style={{
          borderRadius: 'var(--radius-xl)',
          background: 'var(--hero-gradient)',
          padding: '38px 30px',
          color: '#ffffff',
          textAlign: 'center',
          boxShadow: '0 22px 50px rgba(0, 140, 210, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            padding: '5px 14px',
            borderRadius: 999,
            background: 'rgba(255, 255, 255, 0.16)',
            fontSize: '0.78rem',
            fontWeight: 600
          }}
        >
          <Pill size={14} /> HEALTHIO MEDICINE INTELLIGENCE HUB
        </span>

        <h1
          style={{
            margin: 0,
            fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)',
            fontWeight: 700,
            lineHeight: 1.16
          }}
        >
          Your Trusted Medicine Information Hub
        </h1>

        <p style={{ margin: 0, maxWidth: 660, fontSize: '0.94rem', opacity: 0.92 }}>
          Search for medicines to review their general purpose, common side effects, safety
          precautions, and drug interaction awareness. HEALTHIO never prescribes or recommends dose
          changes.
        </p>

        {/* Prominent Amber Medical Disclaimer Inside Hero (Matches Reference) */}
        <div
          style={{
            maxWidth: 740,
            width: '100%',
            background: '#fffbeb',
            color: '#92400e',
            border: '1px solid #fcd34d',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
            textAlign: 'left',
            fontSize: '0.8rem',
            lineHeight: 1.5
          }}
        >
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Medical Disclaimer:</strong> The information provided here is for general
            educational awareness only. Always consult a qualified doctor or licensed pharmacist
            before starting, stopping, or changing any medication.
          </div>
        </div>

        {/* Large Pill Search Bar (Matches Reference) */}
        <div style={{ position: 'relative', width: '100%', maxWidth: 640, marginTop: 4 }}>
          <Search
            size={19}
            style={{
              position: 'absolute',
              left: 20,
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#475569'
            }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for medicines, categories, or purposes (e.g., Ibuprofen, Fever, Diabetes)..."
            style={{
              width: '100%',
              padding: '15px 22px 15px 48px',
              borderRadius: 999,
              border: 'none',
              outline: 'none',
              background: '#ffffff',
              color: '#0f172a',
              fontSize: '0.94rem',
              boxShadow: '0 14px 32px rgba(3, 18, 42, 0.22)'
            }}
          />
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
          {CATEGORIES.map((cat) => {
            const active = filterType === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterType(cat)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  border: '1px solid rgba(255,255,255,0.35)',
                  background: active ? '#ffffff' : 'rgba(255,255,255,0.14)',
                  color: active ? '#0b4f8c' : '#ffffff',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Split Results List + Detailed Medicine Safety Card */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: 20,
          alignItems: 'start'
        }}
      >
        {/* Left List */}
        <div className="glass-card" style={{ padding: 18 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14
            }}
          >
            <span style={{ fontWeight: 700, fontSize: '0.98rem' }}>
              Medicines ({filteredMedicines.length})
            </span>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              Educational Reference
            </span>
          </div>

          {filteredMedicines.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)' }}>
              No medicines matched "{query}". Try clearing your search filter.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filteredMedicines.map((med) => {
                const selected = med.id === activeMedicine.id;
                return (
                  <button
                    key={med.id}
                    type="button"
                    onClick={() => setSelectedId(med.id)}
                    style={{
                      textAlign: 'left',
                      padding: '13px 15px',
                      borderRadius: 'var(--radius-md)',
                      background: selected ? 'var(--accent-soft)' : 'var(--bg-surface)',
                      border: selected
                        ? '1px solid var(--accent-primary)'
                        : '1px solid var(--border-subtle)',
                      cursor: 'pointer',
                      color: 'var(--text-primary)'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8
                      }}
                    >
                      <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>{med.name}</span>
                      <span className="badge" style={{ fontSize: '0.68rem' }}>
                        {med.availability.includes('Prescription') ? 'Rx' : 'OTC'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      {med.category}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Detailed Medicine Card */}
        {activeMedicine && (
          <div className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: 12
              }}
            >
              <div>
                <span className="badge" style={{ marginBottom: 8 }}>
                  {activeMedicine.availability}
                </span>
                <h2 style={{ margin: 0, fontSize: '1.42rem', fontWeight: 700 }}>
                  {activeMedicine.name}
                </h2>
                <div style={{ fontSize: '0.84rem', color: 'var(--accent-primary)', fontWeight: 500 }}>
                  {activeMedicine.category}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onAskAboutMedicine(
                    `Tell me general educational safety information about ${activeMedicine.name}`
                  )
                }
                className="btn btn-primary btn-sm"
              >
                <Sparkles size={14} /> Ask AI Copilot
              </button>
            </div>

            {/* General Purpose */}
            <div
              style={{
                padding: 15,
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                General Purpose
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {activeMedicine.purpose}
              </p>
            </div>

            {/* Common Side Effects */}
            <div
              style={{
                padding: 15,
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  marginBottom: 8
                }}
              >
                <AlertTriangle size={16} color="var(--warning)" /> Common Side Effects
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {activeMedicine.sideEffects.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Safety Precautions */}
            <div
              style={{
                padding: 15,
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  marginBottom: 8
                }}
              >
                <ShieldCheck size={16} color="var(--accent-secondary)" /> Safety Precautions
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {activeMedicine.precautions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Drug Interaction Awareness */}
            <div
              style={{
                padding: 15,
                borderRadius: 'var(--radius-md)',
                background: 'rgba(239, 68, 68, 0.08)',
                border: '1px solid rgba(239, 68, 68, 0.25)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  marginBottom: 8
                }}
              >
                <Repeat size={16} color="#f87171" /> Drug Interaction Awareness
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {activeMedicine.interactions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Pharmacist / Doctor Guidance */}
            <div
              style={{
                padding: 15,
                borderRadius: 'var(--radius-md)',
                background: 'var(--accent-soft)',
                border: '1px solid var(--border-strong)',
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
                fontSize: '0.84rem',
                lineHeight: 1.55
              }}
            >
              <Stethoscope size={18} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Consult a Pharmacist or Doctor:</strong> {activeMedicine.guidance}
              </div>
            </div>
          </div>
        )}
      </div>

      <MedicalDisclaimerBanner compact />
    </div>
  );
}
