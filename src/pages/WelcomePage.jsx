import React from 'react';
import {
  ArrowRight,
  MapPin,
  Droplets,
  FileText,
  ShieldCheck,
  HeartPulse,
  Sun,
  Moon,
  CheckCircle2,
  Lock,
  Baby
} from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import RealHumanHeart from '../components/common/RealHumanHeart';
import LanguageSelector from '../components/common/LanguageSelector';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const PLATFORM_PILLARS = [
  {
    icon: MapPin,
    title: 'Specialist Hospital Map',
    desc: 'Live OpenStreetMap highlighting which hospitals excel in Heart, Brain, Ortho & Emergency care.'
  },
  {
    icon: Droplets,
    title: 'Blood Donation Alerts',
    desc: 'Instant alerts sent to matching Blood Group profiles whenever someone nearby urgently needs blood.'
  },
  {
    icon: FileText,
    title: 'Report Action Planner',
    desc: 'Submit lab or scan reports and get structured next steps, specialist matches & red-flag guidance.'
  },
  {
    icon: Baby,
    title: 'Daily & Pregnancy Care',
    desc: 'Daily diet, liter-by-liter water alerts, and trimester-wise pregnancy activity schedules.'
  }
];

export default function WelcomePage({ onGetStarted, onOpenAuth }) {
  const { mode, toggleMode } = useTheme();
  const { t } = useLanguage();

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
      {/* Top Navigation */}
      <header
        style={{
          maxWidth: 1320,
          margin: '0 auto',
          padding: '20px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap'
        }}
      >
        <BrandLogo size={42} subtitle={t('brandSubtitle')} />

        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            fontSize: '0.88rem',
            color: 'var(--text-secondary)',
            fontWeight: 500
          }}
        >
          <a href="#features">Capabilities</a>
          <a href="#security">Clinical Security</a>
          <a href="#wellness">Daily & Maternal Care</a>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <LanguageSelector compact />
          <button
            type="button"
            onClick={toggleMode}
            className="btn btn-secondary btn-sm"
            aria-label="Toggle dark or light theme"
          >
            {mode === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="btn btn-ghost btn-sm"
          >
            {t('common.login')}
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="btn btn-crimson btn-sm"
          >
            {t('common.signup')}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main
        style={{
          maxWidth: 1320,
          margin: '0 auto',
          padding: '28px 28px 64px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 44,
          alignItems: 'center'
        }}
      >
        {/* Left Hero Copy */}
        <div className="animate-enter">
          <span className="badge badge-crimson" style={{ marginBottom: 16 }}>
            <HeartPulse size={14} /> OFFICIAL CLINICAL HEALTH & EMERGENCY PLATFORM
          </span>

          <h1
            style={{
              margin: '0 0 18px',
              fontSize: 'clamp(2.2rem, 4.3vw, 3.55rem)',
              lineHeight: 1.12,
              fontWeight: 800,
              letterSpacing: '-0.02em'
            }}
          >
            Your Intelligent{' '}
            <span className="crimson-text">Cardiac & Clinical</span>{' '}
            <span className="gradient-text">Health Portal</span>
          </h1>

          <p
            style={{
              margin: '0 0 28px',
              fontSize: '1.02rem',
              lineHeight: 1.7,
              color: 'var(--text-secondary)',
              maxWidth: 580
            }}
          >
            Find the right specialist hospital for every medical condition on a live map, respond
            to matching blood group donation alerts, analyze medical reports for clear next steps,
            and stay healthy with daily diet, hydration & pregnancy schedules.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 28 }}>
            <button type="button" onClick={onGetStarted} className="btn btn-crimson">
              Enter Secure Portal <ArrowRight size={17} />
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="btn btn-secondary"
            >
              Register Clinical Profile
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 18,
              fontSize: '0.82rem',
              color: 'var(--text-muted)'
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={15} color="var(--accent-primary)" /> 12+ Global & Regional Languages
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Lock size={15} color="#fb7185" /> 256-Bit Encrypted Patient Vault
            </span>
          </div>
        </div>

        {/* Right Showcase with Real Red Human Heart */}
        <div className="showcase-3d-wrapper animate-enter" style={{ animationDelay: '0.12s' }}>
          <div
            className="glass-card showcase-3d-board"
            style={{
              padding: 24,
              borderColor: 'rgba(225, 29, 72, 0.35)',
              background:
                'linear-gradient(155deg, rgba(225, 29, 72, 0.12), var(--bg-card) 58%)'
            }}
          >
            <RealHumanHeart bpm={72} />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 12,
                marginTop: 18
              }}
            >
              {[
                { label: 'Hospital Map', value: 'Live OSM', sub: 'By Specialty' },
                { label: 'Blood Alerts', value: 'Instant', sub: 'Group Match' },
                { label: 'AI Copilot', value: 'Right Dock', sub: '24/7 Ready' }
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {stat.label}
                  </div>
                  <div className="mono-num" style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: 2 }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--accent-primary)', marginTop: 2 }}>
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Platform Pillars */}
      <section
        id="features"
        style={{ maxWidth: 1320, margin: '0 auto', padding: '12px 28px 56px' }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 18
          }}
        >
          {PLATFORM_PILLARS.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="glass-card glass-card-interactive"
                style={{ padding: 22 }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background: 'var(--accent-soft)',
                    border: '1px solid var(--border-strong)',
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: 14,
                    color: 'var(--accent-primary)'
                  }}
                >
                  <Icon size={20} />
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '1.05rem', fontWeight: 700 }}>
                  {feat.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Clinical Security & Wellness Footer Cards */}
      <section
        id="security"
        style={{ maxWidth: 1320, margin: '0 auto', padding: '0 28px 72px' }}
      >
        <div
          id="wellness"
          className="glass-card"
          style={{
            padding: 28,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 22,
            borderColor: 'var(--border-strong)'
          }}
        >
          <div>
            <span className="badge" style={{ marginBottom: 10 }}>
              <ShieldCheck size={14} /> CLINICAL SAFETY ARCHITECTURE
            </span>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.35rem', fontWeight: 700 }}>
              Designed for Clarity, Speed & Emergency Readiness
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Every interaction—from matching blood group alerts to hospital specialty routing and
              report next-step plans—is structured around rapid action and safety awareness.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => onOpenAuth('login')} className="btn btn-secondary">
              Member Sign In
            </button>
            <button type="button" onClick={() => onOpenAuth('signup')} className="btn btn-primary">
              Create Official Profile <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
