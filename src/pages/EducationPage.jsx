import React, { useMemo, useState } from 'react';
import { BookOpen, Search, Sparkles, CheckCircle2 } from 'lucide-react';
import MedicalDisclaimerBanner from '../components/common/MedicalDisclaimerBanner';
import { HEALTH_EDUCATION_TOPICS, MEDICAL_GLOSSARY } from '../data/healthData';

export default function EducationPage({ onAskCopilot }) {
  const [termQuery, setTermQuery] = useState('');

  const filteredGlossary = useMemo(() => {
    const q = termQuery.trim().toLowerCase();
    if (!q) return MEDICAL_GLOSSARY;
    return MEDICAL_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(q) || g.plainEnglish.toLowerCase().includes(q)
    );
  }, [termQuery]);

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Header */}
      <div className="glass-card" style={{ padding: 24 }}>
        <span className="badge" style={{ marginBottom: 8 }}>
          <BookOpen size={13} /> PREVENTIVE HEALTH LITERACY
        </span>
        <h1 style={{ margin: 0, fontSize: '1.65rem', fontWeight: 700 }}>
          Health Education & Terminology Explorer
        </h1>
        <p style={{ margin: '6px 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Evidence-based guides and plain-English explanations for medical terms you may see in
          lab reports or clinic summaries.
        </p>
      </div>

      {/* Education Articles Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 18
        }}
      >
        {HEALTH_EDUCATION_TOPICS.map((topic) => (
          <article
            key={topic.id}
            className="glass-card glass-card-interactive"
            style={{
              padding: 22,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 10
                }}
              >
                <span className="badge">{topic.tag}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {topic.readTime}
                </span>
              </div>

              <h2 style={{ margin: '0 0 8px', fontSize: '1.12rem', fontWeight: 700 }}>
                {topic.title}
              </h2>
              <p
                style={{
                  margin: '0 0 12px',
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.55
                }}
              >
                {topic.summary}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {topic.keyPoints.map((pt) => (
                  <div
                    key={pt}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <CheckCircle2
                      size={15}
                      color="var(--accent-secondary)"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onAskCopilot(`Explain more about: ${topic.title}`)}
              className="btn btn-secondary btn-sm"
              style={{ alignSelf: 'flex-start' }}
            >
              <Sparkles size={14} color="var(--accent-primary)" /> Discuss with AI Copilot
            </button>
          </article>
        ))}
      </div>

      {/* Medical Terminology Decoder */}
      <div className="glass-card" style={{ padding: 24 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
            marginBottom: 18
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 700 }}>
              Plain-English Medical Terminology Decoder
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Search common clinical words to understand what they mean
            </p>
          </div>

          <div style={{ position: 'relative', width: 'min(320px, 100%)' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 13,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            />
            <input
              type="search"
              className="input-field"
              style={{ paddingLeft: 36, borderRadius: 999 }}
              placeholder="Filter terms (e.g., HbA1c, SpO2)..."
              value={termQuery}
              onChange={(e) => setTermQuery(e.target.value)}
            />
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 14
          }}
        >
          {filteredGlossary.map((item) => (
            <div
              key={item.term}
              style={{
                padding: 16,
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--accent-primary)' }}>
                {item.term}
              </div>
              <p style={{ margin: '6px 0', fontSize: '0.84rem', lineHeight: 1.55 }}>
                {item.plainEnglish}
              </p>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.context}</div>
            </div>
          ))}
        </div>
      </div>

      <MedicalDisclaimerBanner compact />
    </div>
  );
}
