import React from 'react';
import { ORGAN_PROFILES } from '../../data/healthData';

const HOTSPOTS = [
  { id: 'brain', label: 'Brain', cx: 110, cy: 36 },
  { id: 'lungs', label: 'Lungs', cx: 92, cy: 88 },
  { id: 'heart', label: 'Heart', cx: 118, cy: 92 },
  { id: 'stomach', label: 'Stomach', cx: 110, cy: 134 }
];

export default function BodyAnatomyMap({ selectedOrgan, onSelectOrgan }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Organ Filter Pills (Matches Top-Right Reference "All / Heart / Brain / Lungs / Stomach") */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {ORGAN_PROFILES.map((organ) => {
          const active = selectedOrgan === organ.id;
          return (
            <button
              key={organ.id}
              type="button"
              onClick={() => onSelectOrgan(organ.id)}
              className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
              style={{ fontWeight: active ? 700 : 500 }}
            >
              {organ.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Anatomy Canvas */}
      <div
        style={{
          position: 'relative',
          borderRadius: 'var(--radius-lg)',
          background:
            'radial-gradient(circle at 50% 45%, var(--accent-soft), rgba(10, 22, 46, 0.25) 75%)',
          border: '1px solid var(--border-subtle)',
          padding: 16,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          alignItems: 'center',
          gap: 12,
          minHeight: 245
        }}
      >
        {/* Human Silhouette + Hotspots */}
        <svg
          viewBox="0 0 220 260"
          style={{ width: '100%', maxWidth: 195, height: 'auto', margin: '0 auto' }}
          role="img"
          aria-label="Interactive human anatomy organ map"
        >
          <defs>
            <linearGradient id="bodySilhouette" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          {/* Subtle Scanner Halo */}
          <circle
            cx="110"
            cy="125"
            r="92"
            fill="none"
            stroke="var(--border-subtle)"
            strokeDasharray="4 5"
          />

          {/* Clean Anatomical Silhouette */}
          <path
            d="M110 16c13 0 23 10 23 23s-10 23-23 23-23-10-23-23 10-23 23-23Zm-30 56c0-6 6-10 13-10h34c7 0 13 4 13 10l18 46c3 7-2 14-9 14h-7l-6 98c0 6-5 11-11 11h-4c-5 0-9-4-10-9l-11-56-11 56c-1 5-5 9-10 9h-4c-6 0-11-5-11-11l-6-98h-7c-7 0-12-7-9-14l18-46Z"
            fill="url(#bodySilhouette)"
            stroke="var(--accent-primary)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          {/* Interactive Organ Hotspots */}
          {HOTSPOTS.map((spot) => {
            const isSelected = selectedOrgan === spot.id || selectedOrgan === 'all';
            const isFocus = selectedOrgan === spot.id;
            return (
              <g
                key={spot.id}
                onClick={() => onSelectOrgan(spot.id)}
                style={{ cursor: 'pointer' }}
              >
                {isFocus && (
                  <circle
                    cx={spot.cx}
                    cy={spot.cy}
                    r="17"
                    fill="none"
                    stroke="var(--accent-primary)"
                    strokeWidth="1.5"
                    opacity="0.7"
                  />
                )}
                <circle
                  cx={spot.cx}
                  cy={spot.cy}
                  r={isFocus ? 10 : 7.5}
                  fill={isSelected ? 'var(--accent-primary)' : 'rgba(148, 163, 184, 0.55)'}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <title>{spot.label}</title>
              </g>
            );
          })}
        </svg>

        {/* Organ Detail Preview Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {HOTSPOTS.map((spot) => {
            const active = selectedOrgan === spot.id;
            const profile = ORGAN_PROFILES.find((p) => p.id === spot.id);
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => onSelectOrgan(spot.id)}
                style={{
                  textAlign: 'left',
                  padding: '9px 12px',
                  borderRadius: 'var(--radius-md)',
                  border: active
                    ? '1px solid var(--accent-primary)'
                    : '1px solid var(--border-subtle)',
                  background: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)'
                  }}
                >
                  <span>{spot.label}</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--accent-primary)' }}>
                    {profile?.metrics[0]?.value} {profile?.metrics[0]?.unit}
                  </span>
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  {profile?.status}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
