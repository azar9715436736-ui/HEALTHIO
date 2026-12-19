import React, { useState } from 'react';
import {
  MapPin,
  Droplets,
  FileSearch,
  Utensils,
  Baby,
  Bot,
  Send,
  Activity,
  CheckCircle2,
  Circle,
  HeartPulse
} from 'lucide-react';
import BodyAnatomyMap from '../components/common/BodyAnatomyMap';
import MedicalDisclaimerBanner from '../components/common/MedicalDisclaimerBanner';
import { ORGAN_PROFILES, VITALS_TREND_SERIES } from '../data/healthData';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage({
  onNavigate,
  onAskCopilot,
  waterLiters,
  matchingBloodAlertsCount,
  reminders,
  onToggleReminder
}) {
  const { user } = useAuth();
  const [selectedOrgan, setSelectedOrgan] = useState('heart');
  const [quickPrompt, setQuickPrompt] = useState('');

  const activeOrgan =
    ORGAN_PROFILES.find((item) => item.id === selectedOrgan) || ORGAN_PROFILES[0];

  const handleQuickAsk = (e) => {
    e.preventDefault();
    if (!quickPrompt.trim()) return;
    onAskCopilot(quickPrompt.trim());
    setQuickPrompt('');
  };

  const hrPoints = VITALS_TREND_SERIES.map((d, i) => {
    const x = 18 + i * 64;
    const y = 110 - (d.hr - 50) * 1.9;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Welcome Banner */}
      <div
        className="glass-card"
        style={{
          padding: '22px 26px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          background:
            'linear-gradient(125deg, rgba(16, 185, 129, 0.14), rgba(225, 29, 72, 0.08), var(--bg-card) 70%)'
        }}
      >
        <div>
          <span className="badge badge-crimson" style={{ marginBottom: 8 }}>
            <HeartPulse size={13} /> CLINICAL PORTAL • {user?.bloodGroup || 'A+'} • {user?.place || 'Chennai'}
          </span>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.38rem, 2.4vw, 1.88rem)', fontWeight: 700 }}>
            Welcome, <span className="gradient-text">{user?.name || 'Member'}</span>
          </h1>
          <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            Age {user?.age || '28'} • {user?.gender || 'Female'} •{' '}
            {user?.wellnessGoal || 'Preventive Wellness'}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            onClick={() => onNavigate('hospitalMap')}
            className="btn btn-secondary"
          >
            <MapPin size={16} /> Hospital Map
          </button>
          <button
            type="button"
            onClick={() => onAskCopilot('Give me a quick daily summary for my heart, hydration, and wellness goals.')}
            className="btn btn-primary"
          >
            <Bot size={16} /> Open Right AI Copilot
          </button>
        </div>
      </div>

      {/* Quick Action Command Tiles */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 14
        }}
      >
        <button
          type="button"
          onClick={() => onNavigate('hospitalMap')}
          className="glass-card glass-card-interactive"
          style={{ padding: 18, textAlign: 'left', cursor: 'pointer', color: 'var(--text-primary)' }}
        >
          <MapPin size={20} color="#e11d48" />
          <div style={{ fontWeight: 700, fontSize: '0.96rem', marginTop: 10 }}>Hospital & Doctor Map</div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Heart, Neuro, Ortho & Maternity specialists on live map
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('bloodAlerts')}
          className="glass-card glass-card-interactive"
          style={{ padding: 18, textAlign: 'left', cursor: 'pointer', color: 'var(--text-primary)' }}
        >
          <Droplets size={20} color="#fb7185" />
          <div style={{ fontWeight: 700, fontSize: '0.96rem', marginTop: 10 }}>
            Blood Alerts ({matchingBloodAlertsCount} Match)
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Active requests for your {user?.bloodGroup || 'A+'} group
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('reportAnalyzer')}
          className="glass-card glass-card-interactive"
          style={{ padding: 18, textAlign: 'left', cursor: 'pointer', color: 'var(--text-primary)' }}
        >
          <FileSearch size={20} color="var(--accent-primary)" />
          <div style={{ fontWeight: 700, fontSize: '0.96rem', marginTop: 10 }}>Submit Medical Report</div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Upload lab/ECG & get clear next-step guidance
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('dailyWellness')}
          className="glass-card glass-card-interactive"
          style={{ padding: 18, textAlign: 'left', cursor: 'pointer', color: 'var(--text-primary)' }}
        >
          <Utensils size={20} color="#06b6d4" />
          <div style={{ fontWeight: 700, fontSize: '0.96rem', marginTop: 10 }}>
            Water: {waterLiters.toFixed(2)} / {Number(user?.waterTargetLiters || 3).toFixed(1)} L
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Daily food plan & liter-by-liter hydration alerts
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('pregnancyCare')}
          className="glass-card glass-card-interactive"
          style={{ padding: 18, textAlign: 'left', cursor: 'pointer', color: 'var(--text-primary)' }}
        >
          <Baby size={20} color="#ec4899" />
          <div style={{ fontWeight: 700, fontSize: '0.96rem', marginTop: 10 }}>Pregnancy Schedule</div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Trimester tracker & daily maternal activities
          </div>
        </button>
      </div>

      {/* Body Overview + Right-Side Quick AI Copilot Launcher */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
          gap: 20,
          alignItems: 'stretch'
        }}
      >
        <div className="glass-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 700 }}>
                Body & Organ Overview
              </h2>
              <p style={{ margin: '2px 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Select an organ system to inspect baseline wellness metrics
              </p>
            </div>
            <span className="badge badge-success">{activeOrgan.status}</span>
          </div>

          <BodyAnatomyMap selectedOrgan={selectedOrgan} onSelectOrgan={setSelectedOrgan} />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
              gap: 10
            }}
          >
            {activeOrgan.metrics.map((metric) => (
              <div
                key={metric.label}
                style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  {metric.label}
                </div>
                <div className="mono-num" style={{ fontSize: '1.22rem', fontWeight: 700, marginTop: 4 }}>
                  {metric.value}{' '}
                  <span style={{ fontSize: '0.72rem', fontWeight: 500, color: 'var(--text-muted)' }}>
                    {metric.unit}
                  </span>
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--accent-primary)', marginTop: 3 }}>
                  {metric.trend}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Heart Rate Trend + Quick Prompt to Right-Side Copilot */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="glass-card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h2 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>
                Daily Cardiac Rhythm Trend
              </h2>
              <span className="badge badge-crimson">
                <Activity size={12} /> 72 BPM
              </span>
            </div>
            <svg viewBox="0 0 360 128" style={{ width: '100%', height: 'auto' }}>
              <defs>
                <linearGradient id="hrLineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#e11d48" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
              <polyline
                fill="none"
                stroke="url(#hrLineGrad)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={hrPoints}
              />
              {VITALS_TREND_SERIES.map((d, i) => {
                const x = 18 + i * 64;
                const y = 110 - (d.hr - 50) * 1.9;
                return (
                  <g key={d.time}>
                    <circle cx={x} cy={y} r="4.5" fill="#e11d48" stroke="#ffffff" strokeWidth="1.5" />
                    <text x={x} y="124" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">
                      {d.time}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="glass-card" style={{ padding: 22 }}>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.08rem', fontWeight: 700 }}>
              Quick Ask — Opens Right-Side AI Copilot
            </h2>
            <form onSubmit={handleQuickAsk} style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <input
                type="text"
                className="input-field"
                placeholder="Ask about a symptom, report, blood group, or medicine..."
                value={quickPrompt}
                onChange={(e) => setQuickPrompt(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '10px 16px' }}>
                <Send size={16} />
              </button>
            </form>

            <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: 8 }}>
              Today's Priority Reminders
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {reminders.slice(0, 3).map((rem) => (
                <button
                  key={rem.id}
                  type="button"
                  onClick={() => onToggleReminder(rem.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '9px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    opacity: rem.completed ? 0.65 : 1
                  }}
                >
                  {rem.completed ? (
                    <CheckCircle2 size={16} color="var(--success)" />
                  ) : (
                    <Circle size={16} color="var(--accent-primary)" />
                  )}
                  <span style={{ fontSize: '0.82rem', textDecoration: rem.completed ? 'line-through' : 'none' }}>
                    {rem.time} — {rem.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <MedicalDisclaimerBanner />
    </div>
  );
}
