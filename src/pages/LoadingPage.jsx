import React, { useEffect, useState } from 'react';
import { ShieldCheck, HeartPulse, Sparkles, Lock } from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';

const LOADING_MESSAGES = [
  'Establishing 256-Bit Encrypted Clinical Session...',
  'Connecting Live Specialist Hospital & Doctor Network...',
  'Synchronizing Blood Group Emergency Alert Channel...',
  'Initializing Healthio AI Copilot & Daily Wellness Engine...'
];

export default function LoadingPage({ onComplete }) {
  const [progress, setProgress] = useState(8);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return Math.min(100, prev + 4);
      });
    }, 85);

    const msgTimer = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 640);

    const doneTimer = setTimeout(() => {
      onComplete();
    }, 2400);

    return () => {
      clearInterval(stepTimer);
      clearInterval(msgTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 24
      }}
    >
      <div
        className="glass-card animate-enter"
        style={{
          width: '100%',
          maxWidth: 490,
          padding: '42px 34px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          borderColor: 'rgba(225, 29, 72, 0.32)'
        }}
      >
        {/* Crimson + Emerald Biometric Scanner Rings */}
        <div
          style={{
            position: 'relative',
            width: 156,
            height: 156,
            margin: '0 auto 26px',
            display: 'grid',
            placeItems: 'center'
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              border: '2px dashed #e11d48',
              opacity: 0.55,
              animation: 'spinSlow 8s linear infinite'
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 14,
              borderRadius: '50%',
              border: '2px solid var(--accent-primary)',
              opacity: 0.45,
              animation: 'pulseRing 1.7s ease-out infinite'
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 16,
              right: 16,
              height: 2,
              background: 'linear-gradient(90deg, transparent, #e11d48, #10b981, transparent)',
              boxShadow: '0 0 14px rgba(225, 29, 72, 0.8)',
              animation: 'scanBeam 1.8s ease-in-out infinite'
            }}
          />
          <div className="animate-heartbeat">
            <BrandLogo size={68} showText={false} />
          </div>
        </div>

        <span className="badge badge-crimson" style={{ marginBottom: 14 }}>
          <HeartPulse size={13} /> SECURE CLINICAL PORTAL INITIALIZATION
        </span>

        <h2 style={{ margin: '0 0 8px', fontSize: '1.52rem', fontWeight: 700 }}>
          HEALTH<span className="gradient-text">IO</span>
        </h2>

        <p
          style={{
            margin: '0 0 24px',
            minHeight: 42,
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
            transition: 'opacity 0.25s ease'
          }}
        >
          {LOADING_MESSAGES[messageIndex]}
        </p>

        {/* Progress Bar */}
        <div
          style={{
            width: '100%',
            height: 8,
            borderRadius: 999,
            background: 'var(--bg-pill)',
            overflow: 'hidden',
            border: '1px solid var(--border-subtle)',
            marginBottom: 12
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #e11d48, #10b981)',
              boxShadow: '0 0 16px rgba(16, 185, 129, 0.45)',
              transition: 'width 0.12s linear'
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.76rem',
            color: 'var(--text-muted)'
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Lock size={13} color="var(--accent-primary)" /> TLS 1.3 Vault Active
          </span>
          <span className="mono-num" style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>
            {progress}%
          </span>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="btn btn-ghost btn-sm"
          style={{ marginTop: 18 }}
        >
          <Sparkles size={14} /> Enter Secure Portal
        </button>
      </div>
    </div>
  );
}
