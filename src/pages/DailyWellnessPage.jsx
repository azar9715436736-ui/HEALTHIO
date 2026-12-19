import React, { useState } from 'react';
import {
  Utensils,
  Droplets,
  Bell,
  Plus,
  CheckCircle2,
  Circle,
  Trash2,
  Sparkles,
  Bot
} from 'lucide-react';
import { DAILY_DIET_SCHEDULE } from '../data/clinicalNetworkData';
import { useAuth } from '../context/AuthContext';

export default function DailyWellnessPage({
  waterLiters,
  onAddWater,
  onResetWater,
  reminders,
  onToggleReminder,
  onAddReminder,
  onDeleteReminder,
  onAskCopilot
}) {
  const { user, updateProfile } = useAuth();
  const targetLiters = Number(user?.waterTargetLiters || 3.0);

  const [completedMeals, setCompletedMeals] = useState({});
  const [notifEnabled, setNotifEnabled] = useState(() => {
    return localStorage.getItem('healthio_daily_notif') !== 'false';
  });
  const [liveToast, setLiveToast] = useState('');

  // Custom daily schedule item
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('08:30 AM');
  const [note, setNote] = useState('');

  const pct = Math.min(100, Math.round((waterLiters / targetLiters) * 100));

  const toggleMeal = (meal) => {
    const nextState = !completedMeals[meal.id];
    setCompletedMeals((prev) => ({ ...prev, [meal.id]: nextState }));
    if (nextState && meal.waterLiters) {
      onAddWater(meal.waterLiters);
    }
  };

  const handleToggleDailyNotif = async () => {
    const next = !notifEnabled;
    setNotifEnabled(next);
    localStorage.setItem('healthio_daily_notif', String(next));
    if (next && typeof window !== 'undefined' && 'Notification' in window) {
      await Notification.requestPermission();
    }
    setLiveToast(
      next
        ? 'Daily nutrition & water notifications enabled! You will receive scheduled reminders.'
        : 'Daily notifications paused.'
    );
    setTimeout(() => setLiveToast(''), 4000);
  };

  const handleTestNotification = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        await Notification.requestPermission();
      }
      if (Notification.permission === 'granted') {
        new Notification('HEALTHIO Daily Hydration & Meal Reminder', {
          body: `Drink 500 ml water (${waterLiters.toFixed(2)}L / ${targetLiters}L done today) & follow your balanced meal plan.`
        });
      }
    }
    setLiveToast(
      `Reminder Alert: Time for 500 ml water! Progress: ${waterLiters.toFixed(2)}L / ${targetLiters}L target.`
    );
    setTimeout(() => setLiveToast(''), 4500);
  };

  const handleAddCustomSchedule = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddReminder({
      id: `rem_${Date.now()}`,
      title: title.trim(),
      time: time.trim() || '09:00 AM',
      day: 'Daily',
      category: 'Nutrition & Water',
      note: note.trim() || 'Daily wellness target',
      completed: false
    });
    setTitle('');
    setNote('');
  };

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header + Notification Bar */}
      <div className="glass-card" style={{ padding: 24 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 14
          }}
        >
          <div>
            <span className="badge" style={{ marginBottom: 8 }}>
              <Utensils size={13} /> DAILY DIET, WATER LITERS & NOTIFICATIONS
            </span>
            <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 700 }}>
              Daily Healthy Eating Schedule & Hydration Tracker
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Follow your timed nutrition schedule, track daily water intake in Liters, and keep
              daily health notifications active.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={handleToggleDailyNotif}
              className={`btn btn-sm ${notifEnabled ? 'btn-primary' : 'btn-secondary'}`}
            >
              <Bell size={14} /> {notifEnabled ? 'Daily Alerts: ON' : 'Daily Alerts: OFF'}
            </button>
            <button
              type="button"
              onClick={handleTestNotification}
              className="btn btn-secondary btn-sm"
            >
              <Sparkles size={14} /> Test Daily Notification
            </button>
          </div>
        </div>
      </div>

      {liveToast && (
        <div
          className="glass-card animate-enter"
          style={{
            padding: '13px 18px',
            borderColor: 'var(--accent-primary)',
            background: 'var(--accent-soft)',
            fontSize: '0.86rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 10
          }}
        >
          <Bell size={17} color="var(--accent-primary)" />
          <span>{liveToast}</span>
        </div>
      )}

      {/* Water Intake (Liters) + Custom Target */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 20,
          alignItems: 'stretch'
        }}
      >
        <div className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <Droplets size={22} color="#06b6d4" />
              <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700 }}>
                Daily Water Intake (Liters)
              </h2>
            </div>
            <span className="badge badge-success">{pct}% of Goal</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span className="mono-num" style={{ fontSize: '2.4rem', fontWeight: 800, color: '#06b6d4' }}>
              {waterLiters.toFixed(2)} L
            </span>
            <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
              / {targetLiters.toFixed(1)} Liters recommended daily
            </span>
          </div>

          <div
            style={{
              width: '100%',
              height: 12,
              borderRadius: 999,
              background: 'var(--bg-pill)',
              overflow: 'hidden',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #06b6d4, #10b981)',
                transition: 'width 0.35s var(--ease-smooth)'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" onClick={() => onAddWater(0.25)} className="btn btn-primary btn-sm">
              + 0.25 L (1 Glass)
            </button>
            <button type="button" onClick={() => onAddWater(0.5)} className="btn btn-secondary btn-sm">
              + 0.50 L (Bottle)
            </button>
            <button type="button" onClick={onResetWater} className="btn btn-ghost btn-sm">
              Reset Today
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <span>Daily Target (Liters):</span>
            <select
              className="input-field"
              style={{ width: 130, padding: '6px 10px' }}
              value={targetLiters}
              onChange={(e) => updateProfile({ waterTargetLiters: Number(e.target.value) })}
            >
              {[2.0, 2.5, 3.0, 3.5, 4.0].map((v) => (
                <option key={v} value={v}>
                  {v.toFixed(1)} Liters
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Add Custom Daily Notification Item */}
        <form
          onSubmit={handleAddCustomSchedule}
          className="glass-card"
          style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}
        >
          <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
            Add Daily Meal / Hydration / Habit Alert
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px', gap: 10 }}>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Evening Walk or Green Tea"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="text"
              className="input-field"
              placeholder="05:30 PM"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
          <input
            type="text"
            className="input-field"
            placeholder="Note (e.g., Drink 250 ml water after walk)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={15} /> Add to Daily Schedule
            </button>
            <button
              type="button"
              onClick={() =>
                onAskCopilot(
                  `Create a customized daily food and water plan for age ${user?.age || 28}, blood group ${user?.bloodGroup || 'A+'}.`
                )
              }
              className="btn btn-secondary btn-sm"
            >
              <Bot size={14} /> Personalize with AI Copilot
            </button>
          </div>
        </form>
      </div>

      {/* Timed Daily Healthy Eating Plan */}
      <div className="glass-card" style={{ padding: 24 }}>
        <h2 style={{ margin: '0 0 14px', fontSize: '1.18rem', fontWeight: 700 }}>
          What To Eat Today for Optimal Energy & Heart Health
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {DAILY_DIET_SCHEDULE.map((meal) => {
            const done = Boolean(completedMeals[meal.id]);
            return (
              <div
                key={meal.id}
                onClick={() => toggleMeal(meal)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-surface)',
                  border: done ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                  opacity: done ? 0.72 : 1,
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  {done ? (
                    <CheckCircle2 size={20} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <Circle size={20} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className="mono-num badge" style={{ padding: '2px 9px' }}>
                        {meal.time}
                      </span>
                      <strong style={{ fontSize: '0.95rem', textDecoration: done ? 'line-through' : 'none' }}>
                        {meal.slot}
                      </strong>
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-primary)', marginTop: 4 }}>
                      {meal.food}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      Benefit: {meal.benefit}
                    </div>
                  </div>
                </div>
                <span className="badge badge-success" style={{ flexShrink: 0 }}>
                  +{meal.waterLiters}L
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Saved Daily Notification Checklist */}
      <div className="glass-card" style={{ padding: 24 }}>
        <h2 style={{ margin: '0 0 14px', fontSize: '1.12rem', fontWeight: 700 }}>
          Active Daily Reminders ({reminders.length})
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {reminders.map((rem) => (
            <div
              key={rem.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '12px 15px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                opacity: rem.completed ? 0.68 : 1
              }}
            >
              <button
                type="button"
                onClick={() => onToggleReminder(rem.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  flex: 1,
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-primary)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                {rem.completed ? (
                  <CheckCircle2 size={19} color="var(--success)" />
                ) : (
                  <Circle size={19} color="var(--accent-primary)" />
                )}
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', textDecoration: rem.completed ? 'line-through' : 'none' }}>
                    {rem.title}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {rem.day} • {rem.time} — {rem.note}
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => onDeleteReminder(rem.id)}
                className="btn btn-ghost btn-sm"
                style={{ padding: 6 }}
                aria-label="Delete reminder"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
