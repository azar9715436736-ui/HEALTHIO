import React from 'react';
import { Sun, Moon, Palette, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeCustomizer() {
  const {
    mode,
    setMode,
    accentId,
    setAccentId,
    customColor,
    setCustomColor,
    animationsEnabled,
    setAnimationsEnabled,
    presets
  } = useTheme();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Light / Dark Mode Switch */}
      <div>
        <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: 8 }}>Interface Mode</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button
            type="button"
            onClick={() => setMode('dark')}
            className={`btn ${mode === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: 'var(--radius-md)' }}
          >
            <Moon size={16} /> Dark Futuristic
          </button>
          <button
            type="button"
            onClick={() => setMode('light')}
            className={`btn ${mode === 'light' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: 'var(--radius-md)' }}
          >
            <Sun size={16} /> Clinical Light
          </button>
        </div>
      </div>

      {/* Editable Accent Color Presets */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            fontSize: '0.84rem',
            fontWeight: 600,
            marginBottom: 10
          }}
        >
          <Palette size={16} color="var(--accent-primary)" /> Editable Accent Theme
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {presets.map((preset) => {
            const active = accentId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setAccentId(preset.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 13px',
                  borderRadius: 'var(--radius-pill)',
                  background: active ? 'var(--accent-soft)' : 'var(--bg-pill)',
                  border: active
                    ? '1px solid var(--accent-primary)'
                    : '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  cursor: 'pointer'
                }}
              >
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})`
                  }}
                />
                {preset.name}
              </button>
            );
          })}

          {/* Custom Color Picker */}
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 13px',
              borderRadius: 'var(--radius-pill)',
              background: accentId === 'custom' ? 'var(--accent-soft)' : 'var(--bg-pill)',
              border:
                accentId === 'custom'
                  ? '1px solid var(--accent-primary)'
                  : '1px solid var(--border-subtle)',
              fontSize: '0.8rem',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            <input
              type="color"
              value={customColor}
              onChange={(e) => {
                setCustomColor(e.target.value);
                setAccentId('custom');
              }}
              style={{
                width: 20,
                height: 20,
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                padding: 0
              }}
              aria-label="Pick custom accent color"
            />
            Custom Color
          </label>
        </div>
      </div>

      {/* Motion Toggle */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 14px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-pill)',
          border: '1px solid var(--border-subtle)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Sparkles size={17} color="var(--accent-primary)" />
          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>Ambient Background Motion</div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Floating glow orbs & scanner transitions
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setAnimationsEnabled(!animationsEnabled)}
          className={`btn btn-sm ${animationsEnabled ? 'btn-primary' : 'btn-secondary'}`}
        >
          {animationsEnabled ? 'Enabled' : 'Reduced'}
        </button>
      </div>
    </div>
  );
}
