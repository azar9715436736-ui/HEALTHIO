import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const LEAVES = [
  { left: '4%', size: 22, duration: '13s', delay: '-2s', x1: '48px', x2: '-18px', x3: '64px', x4: '24px', color: '#10b981', opacity: 0.5 },
  { left: '12%', size: 17, duration: '16s', delay: '-7s', x1: '-30px', x2: '38px', x3: '-22px', x4: '35px', color: '#34d399', opacity: 0.42 },
  { left: '21%', size: 26, duration: '14.5s', delay: '-4s', x1: '55px', x2: '-14px', x3: '72px', x4: '40px', color: '#14b8a6', opacity: 0.48 },
  { left: '31%', size: 18, duration: '18s', delay: '-11s', x1: '36px', x2: '-35px', x3: '28px', x4: '-12px', color: '#059669', opacity: 0.44 },
  { left: '42%', size: 24, duration: '15s', delay: '-6s', x1: '-42px', x2: '30px', x3: '-18px', x4: '44px', color: '#34d399', opacity: 0.4 },
  { left: '53%', size: 20, duration: '17.5s', delay: '-9s', x1: '52px', x2: '-22px', x3: '58px', x4: '16px', color: '#10b981', opacity: 0.48 },
  { left: '64%', size: 25, duration: '13.8s', delay: '-1s', x1: '40px', x2: '-36px', x3: '45px', x4: '-10px', color: '#2dd4bf', opacity: 0.42 },
  { left: '74%', size: 18, duration: '16.5s', delay: '-12s', x1: '-38px', x2: '24px', x3: '-26px', x4: '32px', color: '#10b981', opacity: 0.46 },
  { left: '84%', size: 23, duration: '14.2s', delay: '-5s', x1: '46px', x2: '-20px', x3: '60px', x4: '20px', color: '#059669', opacity: 0.5 },
  { left: '92%', size: 19, duration: '19s', delay: '-14s', x1: '-34px', x2: '28px', x3: '-20px', x4: '18px', color: '#6ee7b7', opacity: 0.38 },
  { left: '27%', size: 15, duration: '20s', delay: '-15s', x1: '62px', x2: '10px', x3: '78px', x4: '50px', color: '#fb7185', opacity: 0.28 },
  { left: '68%', size: 16, duration: '17s', delay: '-8s', x1: '-45px', x2: '15px', x3: '-30px', x4: '25px', color: '#14b8a6', opacity: 0.44 }
];

export default function AnimatedBackground() {
  const { mode, animationsEnabled } = useTheme();
  const isDark = mode === 'dark';

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    >
      {/* Subtle Clinical Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: isDark
            ? 'radial-gradient(rgba(16, 185, 129, 0.08) 1px, transparent 1px)'
            : 'radial-gradient(rgba(5, 150, 105, 0.06) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
          opacity: 0.78
        }}
      />

      {/* Ambient Emerald & Crimson Glow Orbs */}
      <div
        style={{
          position: 'absolute',
          top: '-14%',
          right: '-8%',
          width: 580,
          height: 580,
          borderRadius: '50%',
          background: isDark
            ? 'radial-gradient(circle, var(--accent-glow) 0%, transparent 68%)'
            : 'radial-gradient(circle, rgba(16, 185, 129, 0.16) 0%, transparent 70%)',
          filter: 'blur(42px)',
          animation: animationsEnabled ? 'floatSlow 9s ease-in-out infinite' : 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-18%',
          left: '-10%',
          width: 540,
          height: 540,
          borderRadius: '50%',
          background: isDark
            ? 'radial-gradient(circle, rgba(225, 29, 72, 0.16) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(225, 29, 72, 0.09) 0%, transparent 70%)',
          filter: 'blur(46px)',
          animation: animationsEnabled ? 'floatSlow 11s ease-in-out infinite reverse' : 'none'
        }}
      />

      {/* Botanical Leaves Drifting in the Wind */}
      {animationsEnabled &&
        LEAVES.map((leaf, idx) => (
          <svg
            key={idx}
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 32 32"
            style={{
              position: 'absolute',
              top: '-40px',
              left: leaf.left,
              '--wind-x1': leaf.x1,
              '--wind-x2': leaf.x2,
              '--wind-x3': leaf.x3,
              '--wind-x4': leaf.x4,
              '--leaf-opacity': isDark ? leaf.opacity : leaf.opacity * 0.85,
              animation: `leafWindFall ${leaf.duration} linear ${leaf.delay} infinite`,
              filter: isDark ? 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.25))' : 'none'
            }}
          >
            <path
              d="M27 5C15 5 7 12 6 24c12-1 19-9 21-19Z"
              fill={leaf.color}
              fillOpacity="0.82"
            />
            <path
              d="M6 25C11 19 18 12 26 6"
              stroke={isDark ? '#ecfdf5' : '#064e3b'}
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
        ))}
    </div>
  );
}
