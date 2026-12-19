import React, { useState } from 'react';
import {
  Baby,
  CheckCircle2,
  Circle,
  Droplets,
  CalendarHeart,
  Plus,
  Bot,
  Stethoscope,
  MapPin
} from 'lucide-react';
import { PREGNANCY_TRIMESTERS } from '../data/clinicalNetworkData';

export default function PregnancyCarePage({ onAskCopilot, onFindMaternityHospitals }) {
  const [trimesterId, setTrimesterId] = useState('t2');
  const [week, setWeek] = useState(20);
  const [completed, setCompleted] = useState({});
  const [customActivities, setCustomActivities] = useState([]);
  const [newTime, setNewTime] = useState('05:00 PM');
  const [newTitle, setNewTitle] = useState('');

  const activeTrimester =
    PREGNANCY_TRIMESTERS.find((t) => t.id === trimesterId) || PREGNANCY_TRIMESTERS[1];

  const allActivities = [...activeTrimester.dailyActivities, ...customActivities];

  const handleWeekChange = (w) => {
    setWeek(w);
    if (w <= 12) setTrimesterId('t1');
    else if (w <= 27) setTrimesterId('t2');
    else setTrimesterId('t3');
  };

  const handleAddActivity = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setCustomActivities((prev) => [
      ...prev,
      {
        id: `pc_${Date.now()}`,
        time: newTime.trim() || '05:00 PM',
        title: newTitle.trim(),
        type: 'Custom Care'
      }
    ]);
    setNewTitle('');
  };

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header & Trimester / Week Controls */}
      <div
        className="glass-card"
        style={{
          padding: 24,
          background:
            'linear-gradient(125deg, rgba(236, 72, 153, 0.14), var(--bg-card) 60%)',
          borderColor: 'rgba(236, 72, 153, 0.35)'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 14, alignItems: 'center' }}>
          <div>
            <span className="badge badge-crimson" style={{ marginBottom: 8 }}>
              <Baby size={13} /> MATERNAL & PREGNANCY DAILY SCHEDULE
            </span>
            <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 700 }}>
              Pregnancy Daily Activities & Checkup Planner
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Week-by-week prenatal exercises, iron/folic nutrition, hydration targets, and
              antenatal checkup tracking.
            </p>
          </div>

          <button
            type="button"
            onClick={onFindMaternityHospitals}
            className="btn btn-crimson btn-sm"
          >
            <MapPin size={14} /> Find Maternity Hospitals
          </button>
        </div>

        {/* Trimester Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
          {PREGNANCY_TRIMESTERS.map((tri) => (
            <button
              key={tri.id}
              type="button"
              onClick={() => {
                setTrimesterId(tri.id);
                setWeek(tri.id === 't1' ? 8 : tri.id === 't2' ? 20 : 34);
              }}
              className={`btn btn-sm ${trimesterId === tri.id ? 'btn-primary' : 'btn-secondary'}`}
            >
              {tri.name}
            </button>
          ))}
        </div>

        {/* Week Slider */}
        <div style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}>
            <span>Current Pregnancy Week: <strong style={{ color: '#ec4899' }}>Week {week}</strong></span>
            <span>Daily Water Goal: <strong style={{ color: '#06b6d4' }}>{activeTrimester.waterTarget} Liters</strong></span>
          </div>
          <input
            type="range"
            min="1"
            max="40"
            value={week}
            onChange={(e) => handleWeekChange(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#ec4899' }}
          />
        </div>
      </div>

      {/* Trimester Focus & Antenatal Checkups */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 18
        }}
      >
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 8 }}>
            <CalendarHeart size={18} color="#ec4899" /> {activeTrimester.name} Focus
          </div>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {activeTrimester.focus}
          </p>
        </div>

        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 8 }}>
            <Stethoscope size={18} color="var(--accent-primary)" /> Scheduled Scans & Checkups
          </div>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {activeTrimester.checkups}
          </p>
        </div>
      </div>

      {/* Daily Pregnancy Activities Checklist + Add Activity */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
          gap: 20,
          alignItems: 'start'
        }}
      >
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ margin: 0, fontSize: '1.14rem', fontWeight: 700 }}>
              Daily Pregnancy Activities
            </h2>
            <span className="badge">
              <Droplets size={12} /> {activeTrimester.waterTarget}L Water
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {allActivities.map((act) => {
              const done = Boolean(completed[act.id]);
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => setCompleted((prev) => ({ ...prev, [act.id]: !done }))}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    textAlign: 'left',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    opacity: done ? 0.65 : 1
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {done ? (
                      <CheckCircle2 size={19} color="var(--success)" />
                    ) : (
                      <Circle size={19} color="#ec4899" />
                    )}
                    <span>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem', textDecoration: done ? 'line-through' : 'none' }}>
                        {act.title}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        {act.time}
                      </div>
                    </span>
                  </span>
                  <span className="badge">{act.type}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
            Add Personal Pregnancy Activity
          </h2>
          <form onSubmit={handleAddActivity} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Evening fetal kick log or OB-GYN walk-in"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <input
              type="text"
              className="input-field"
              placeholder="05:00 PM"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              <Plus size={16} /> Add Pregnancy Activity
            </button>
          </form>

          <button
            type="button"
            onClick={() =>
              onAskCopilot(
                `I am in pregnancy week ${week} (${activeTrimester.name}). What foods, daily activities, and warning signs should I focus on?`
              )
            }
            className="btn btn-secondary"
          >
            <Bot size={16} /> Ask Pregnancy Copilot (Right Panel)
          </button>
        </div>
      </div>
    </div>
  );
}
