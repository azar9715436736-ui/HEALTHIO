import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function LanguageSelector({ compact = false }) {
  const { lang, setLang, languages } = useLanguage();

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: compact ? '4px 10px' : '6px 12px',
        borderRadius: 999,
        background: 'var(--bg-pill)',
        border: '1px solid var(--border-subtle)'
      }}
    >
      <Globe size={14} color="var(--accent-primary)" />
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        aria-label="Select Language"
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--text-primary)',
          fontSize: compact ? '0.78rem' : '0.84rem',
          fontWeight: 600,
          outline: 'none',
          cursor: 'pointer'
        }}
      >
        {languages.map((l) => (
          <option
            key={l.code}
            value={l.code}
            style={{ background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
          >
            {l.nativeName} ({l.name})
          </option>
        ))}
      </select>
    </div>
  );
}
