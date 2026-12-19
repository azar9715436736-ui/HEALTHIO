import React from 'react';

export default function RealHumanHeart({ compact = false, bpm = 72 }) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: compact ? 250 : 310,
        display: 'grid',
        placeItems: 'center',
        borderRadius: 'var(--radius-lg)',
        background:
          'radial-gradient(circle at 50% 45%, rgba(225, 29, 72, 0.22), rgba(14, 6, 12, 0.92) 74%)',
        border: '1px solid rgba(225, 29, 72, 0.42)',
        boxShadow: 'inset 0 0 42px rgba(225, 29, 72, 0.14)',
        overflow: 'hidden'
      }}
    >
      {/* Subtle Clinical Scan Line */}
      <div
        style={{
          position: 'absolute',
          left: '8%',
          right: '8%',
          height: 2,
          background: 'linear-gradient(90deg, transparent, rgba(251, 113, 133, 0.85), transparent)',
          boxShadow: '0 0 16px rgba(225, 29, 72, 0.85)',
          animation: 'scanBeam 4.8s ease-in-out infinite',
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
          color: '#fecdd3',
          letterSpacing: '0.07em',
          textTransform: 'uppercase',
          fontWeight: 600
        }}
      >
        <span>Anatomical Cardiac Monitor</span>
        <span className="mono-num" style={{ color: '#34d399', fontWeight: 700 }}>
          ● {bpm} BPM • LIVE PULSE
        </span>
      </div>

      {/* Realistic Red Anatomical Human Heart SVG */}
      <svg
        viewBox="0 0 280 260"
        style={{ width: compact ? 215 : 255, height: 'auto', zIndex: 2 }}
        aria-label="Realistic red anatomical human heart visualization"
      >
        <defs>
          <radialGradient id="crimsonMuscle" cx="42%" cy="38%" r="62%">
            <stop offset="0%" stopColor="#ff4d6d" />
            <stop offset="45%" stopColor="#dc2626" />
            <stop offset="82%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#580a16" />
          </radialGradient>
          <radialGradient id="rightAtriumShade" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="65%" stopColor="#9f1239" />
            <stop offset="100%" stopColor="#4c0519" />
          </radialGradient>
          <linearGradient id="aortaGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="50%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>
          <linearGradient id="venaCavaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="60%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
          <linearGradient id="pulmonaryGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <filter id="cardioGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#e11d48" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* Ambient Pulse Halo Behind Heart */}
        <circle
          cx="140"
          cy="138"
          r="76"
          fill="rgba(225, 29, 72, 0.14)"
          style={{ animation: 'pulseRing 1.25s ease-out infinite', transformOrigin: '140px 138px' }}
        />

        <g filter="url(#cardioGlow)" className="animate-heartbeat">
          {/* Superior Vena Cava (Deoxygenated Blue-Tint Vein) */}
          <path
            d="M95 42 L95 94 C95 102, 114 102, 114 94 L114 42 Z"
            fill="url(#venaCavaGrad)"
            stroke="#93c5fd"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <ellipse cx="104.5" cy="42" rx="9.5" ry="3.5" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="1" />

          {/* Aortic Arch & Branches (Brachiocephalic, Carotid, Subclavian) */}
          <path
            d="M132 76 C128 42, 148 28, 166 36 C178 42, 180 62, 174 82 L154 88 C156 68, 152 56, 144 58 C139 60, 142 74, 142 82 Z"
            fill="url(#aortaGrad)"
            stroke="#fda4af"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          {/* Top Aortic Arteries */}
          <path d="M140 42 L136 22 M152 35 L153 16 M165 37 L172 20" stroke="#e11d48" strokeWidth="7" strokeLinecap="round" />
          <path d="M140 42 L136 22 M152 35 L153 16 M165 37 L172 20" stroke="#fda4af" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />

          {/* Pulmonary Trunk Bifurcation */}
          <path
            d="M126 98 C126 76, 154 68, 182 74 L182 88 C160 85, 145 92, 144 106 Z"
            fill="url(#pulmonaryGrad)"
            stroke="#93c5fd"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />

          {/* Right Atrium & Auricle */}
          <path
            d="M114 82 C88 84, 76 108, 82 134 C88 152, 108 158, 120 144 Z"
            fill="url(#rightAtriumShade)"
            stroke="#fb7185"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />

          {/* Left & Right Ventricles (Main Myocardium Body) */}
          <path
            d="M118 88 C142 82, 174 88, 190 112 C204 134, 196 168, 174 192 C156 212, 140 220, 128 214 C106 202, 86 174, 86 140 C86 114, 100 94, 118 88 Z"
            fill="url(#crimsonMuscle)"
            stroke="#fda4af"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          {/* Specular Wet Muscle Highlight */}
          <path
            d="M158 106 C174 116, 182 136, 175 158"
            fill="none"
            stroke="#fecdd3"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.22"
          />
          <path
            d="M104 120 C98 136, 102 154, 112 168"
            fill="none"
            stroke="#fda4af"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.18"
          />

          {/* Anterior Interventricular Coronary Artery & Branches */}
          <path
            d="M138 98 C134 120, 138 144, 134 172 C132 186, 135 200, 132 212"
            fill="none"
            stroke="#fecdd3"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M136 122 C148 128, 162 134, 172 146"
            fill="none"
            stroke="#fda4af"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.78"
          />
          <path
            d="M136 148 C150 156, 162 164, 168 176"
            fill="none"
            stroke="#fda4af"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M135 134 C122 140, 110 148, 102 160"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path
            d="M134 166 C122 174, 114 182, 110 192"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.58"
          />
        </g>

        {/* Live Red/Emerald ECG Strip Overlay at Bottom */}
        <path
          d="M24 234 H88 L97 220 L108 246 L119 204 L130 242 L139 226 H256"
          fill="none"
          stroke="#10b981"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="480"
          style={{ animation: 'ecgDash 2.2s linear infinite' }}
        />
      </svg>

      {/* Bottom Telemetry Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 10,
          left: 14,
          right: 14,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.68rem',
          color: '#fecdd3'
        }}
      >
        <span>Sinus Rhythm • Encrypted Clinical Session</span>
        <span style={{ color: '#34d399', fontWeight: 600 }}>SpO2 99% • BP 118/76</span>
      </div>
    </div>
  );
}
