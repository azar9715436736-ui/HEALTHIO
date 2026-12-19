import React from 'react';

export default function HolographicHeart({ compact = false }) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: compact ? 220 : 285,
        display: 'grid',
        placeItems: 'center',
        borderRadius: 'var(--radius-lg)',
        background:
          'radial-gradient(circle at 50% 42%, rgba(0, 229, 255, 0.16), rgba(4, 14, 30, 0.85) 72%)',
        border: '1px solid var(--border-strong)',
        overflow: 'hidden'
      }}
    >
      {/* Vertical Laser Scan Line */}
      <div
        style={{
          position: 'absolute',
          left: '10%',
          right: '10%',
          height: 2,
          background: 'linear-gradient(90deg, transparent, var(--accent-primary), transparent)',
          boxShadow: '0 0 18px var(--accent-primary)',
          animation: 'scanBeam 4.4s ease-in-out infinite',
          pointerEvents: 'none'
        }}
      />

      {/* Top HUD Tag */}
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: 14,
          right: 14,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.68rem',
          color: '#9eefff',
          letterSpacing: '0.06em',
          textTransform: 'uppercase'
        }}
      >
        <span>3D Cardio Hologram</span>
        <span className="mono-num" style={{ color: '#00d2a8', fontWeight: 600 }}>
          ● 70 BPM • SYNC
        </span>
      </div>

      {/* Holographic Heart & Pedestal SVG */}
      <svg
        viewBox="0 0 260 230"
        style={{ width: compact ? 210 : 250, height: 'auto', zIndex: 2 }}
        aria-label="Holographic 3D heart visualization"
      >
        <defs>
          <radialGradient id="holoCore" cx="50%" cy="42%" r="54%">
            <stop offset="0%" stopColor="#8ff8ff" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#00e5ff" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#006b8f" stopOpacity="0.18" />
          </radialGradient>
          <linearGradient id="pedestalRing" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#00e5ff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#00d2a8" stopOpacity="0.2" />
          </linearGradient>
          <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Holographic Pedestal Rings */}
        <ellipse
          cx="130"
          cy="192"
          rx="86"
          ry="18"
          fill="rgba(0, 229, 255, 0.08)"
          stroke="url(#pedestalRing)"
          strokeWidth="1.6"
        />
        <ellipse
          cx="130"
          cy="192"
          rx="60"
          ry="11"
          fill="none"
          stroke="#00d2a8"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeDasharray="6 4"
        />
        <ellipse cx="130" cy="192" rx="32" ry="6" fill="rgba(0, 229, 255, 0.25)" />

        {/* Vertical Projection Beam */}
        <polygon points="75,192 185,192 162,135 98,135" fill="rgba(0, 229, 255, 0.06)" />

        {/* Stylized Anatomical Heart Geometry */}
        <g filter="url(#neonGlow)" style={{ animation: 'floatSlow 3.8s ease-in-out infinite' }}>
          {/* Major Vessels (Aorta / Vena Cava) */}
          <path
            d="M114 58 C114 36, 134 30, 146 42 C152 48, 152 60, 146 68"
            fill="none"
            stroke="#7ef9ff"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.78"
          />
          <path
            d="M102 68 L102 44 M124 44 L124 30 M136 44 L136 31"
            stroke="#00e5ff"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Main Anatomical Heart Silhouette */}
          <path
            d="M130 68 C112 52, 82 64, 80 96 C78 128, 108 156, 133 168 C156 156, 182 126, 178 96 C174 66, 148 56, 130 68 Z"
            fill="url(#holoCore)"
            stroke="#7ef9ff"
            strokeWidth="2"
          />

          {/* Internal Chamber Wireframe Mesh */}
          <path
            d="M130 72 C128 102, 130 132, 133 166"
            stroke="#c6fcff"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            opacity="0.75"
          />
          <path
            d="M86 102 C108 112, 148 110, 173 98"
            stroke="#9ef8ff"
            strokeWidth="1.2"
            opacity="0.75"
          />
          <path
            d="M95 128 C115 135, 144 134, 165 124"
            stroke="#00d2a8"
            strokeWidth="1.3"
            opacity="0.85"
          />

          {/* Coronary Artery Glowing Trace */}
          <path
            d="M128 82 C136 96, 122 114, 140 134 C146 142, 142 152, 136 158"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            opacity="0.85"
          />

          {/* Live ECG Overlay */}
          <path
            d="M66 116 H96 L104 102 L114 130 L124 88 L134 126 L142 110 H194"
            fill="none"
            stroke="#00ffcc"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="480"
            style={{ animation: 'ecgDash 2.6s linear infinite' }}
          />
        </g>
      </svg>

      {/* Bottom Telemetry Chips */}
      <div
        style={{
          position: 'absolute',
          bottom: 10,
          left: 14,
          right: 14,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.68rem',
          color: '#b4d8f2'
        }}
      >
        <span>Sinus Rhythm • Demo Telemetry</span>
        <span style={{ color: '#00e5ff', fontWeight: 600 }}>SpO2 98%</span>
      </div>
    </div>
  );
}
