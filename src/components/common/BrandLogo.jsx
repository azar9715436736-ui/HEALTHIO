import React from 'react';

export default function BrandLogo({ size = 38, showText = true, subtitle = '' }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 11 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.28),
          background: 'linear-gradient(135deg, rgba(16,185,129,0.18), rgba(225,29,72,0.18))',
          border: '1px solid var(--border-strong)',
          boxShadow: '0 0 22px var(--accent-glow)',
          display: 'grid',
          placeItems: 'center',
          position: 'relative',
          flexShrink: 0
        }}
      >
        <svg
          width={Math.round(size * 0.64)}
          height={Math.round(size * 0.64)}
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="healthioLogoGrad" x1="0" y1="0" x2="48" y2="48">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="55%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>
          <path
            d="M24 41.5S7 31.2 4.5 19.6C2.6 11 8.8 5.5 15.8 5.5c4.1 0 6.8 2.2 8.2 4.8 1.4-2.6 4.1-4.8 8.2-4.8 7 0 13.2 5.5 11.3 14.1C41 31.2 24 41.5 24 41.5Z"
            fill="rgba(225, 29, 72, 0.14)"
            stroke="url(#healthioLogoGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 24h6.5l3-6.5 4.5 13 3.2-6.5H37"
            stroke="#10B981"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {showText && (
        <div style={{ lineHeight: 1.1 }}>
          <div
            style={{
              fontWeight: 700,
              fontSize: size > 40 ? '1.28rem' : '1.08rem',
              letterSpacing: '0.04em',
              color: 'var(--text-primary)'
            }}
          >
            HEALTH<span className="gradient-text">IO</span>
          </div>
          {subtitle && (
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              {subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
