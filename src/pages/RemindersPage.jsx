import React, { useState } from 'react';
import { Bell, Plus, CheckCircle2, Circle, Trash2, Calendar } from 'lucide-react';

const DAYS = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const CATEGORIES = ['Wellness', 'Supplement', 'Activity', 'Appointment', 'Prescribed Med'];

export default function RemindersPage({
  reminders,
  onToggleReminder,
  onAddReminder,
  onDeleteReminder
}) {
  const [selectedDay, setSelectedDay] = useState('All');
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('09:00 AM');
  const [day, setDay] = useState('Mon');
  const [category, setCategory] = useState('Wellness');
  const [note, setNote] = useState('');

  const filtered =
    selectedDay === 'All' ? reminders : reminders.filter((r) => r.day === selectedDay);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddReminder({
      id: `rem_${Date.now()}`,
      title: title.trim(),
      time: time.trim() || '09:00 AM',
      day,
      category,
      note: note.trim() || 'Personal wellness reminder',
      completed: false
    });
    setTitle('');
    setNote('');
  };

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="glass-card" style={{ padding: 24 }}>
        <span className="badge" style={{ marginBottom: 8 }}>
          <Bell size={13} /> SCHEDULE & HABIT TRACKER
        </span>
        <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 700 }}>
          Health & Medicine Schedule Reminders
        </h1>
        <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Organize hydration breaks, clinician appointments, and reminders for medications
          prescribed by your healthcare provider.
        </p>

        {/* Weekly Day Filter Strip (Matches Top-Right Reference Schedule Bar) */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
          {DAYS.map((d) => {
            const active = selectedDay === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setSelectedDay(d)}
                className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
              >
                <Calendar size={13} /> {d}
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: 20,
          alignItems: 'start'
        }}
      >
        {/* Add Reminder Form */}
        <form
          onSubmit={handleAdd}
          className="glass-card"
          style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <h2 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Add New Reminder</h2>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
              Reminder Title
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Evening Walk or Blood Pressure Check"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
                Day
              </label>
              <select
                className="input-field"
                value={day}
                onChange={(e) => setDay(e.target.value)}
              >
                {DAYS.filter((d) => d !== 'All').map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
                Time
              </label>
              <input
                type="text"
                className="input-field"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="08:30 AM"
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
              Category
            </label>
            <select
              className="input-field"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 5 }}>
              Optional Note
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="Take with water / Bring lab printout"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: 4 }}>
            <Plus size={16} /> Add Reminder
          </button>
        </form>

        {/* Reminder List */}
        <div className="glass-card" style={{ padding: 22 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14
            }}
          >
            <h2 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>
              Scheduled Items ({filtered.length})
            </h2>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              Click to mark complete
            </span>
          </div>

          {filtered.length === 0 ? (
            <div style={{ padding: 28, textAlign: 'center', color: 'var(--text-muted)' }}>
              No reminders scheduled for {selectedDay}.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filtered.map((rem) => (
                <div
                  key={rem.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '13px 15px',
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
                      <CheckCircle2 size={20} color="var(--success)" />
                    ) : (
                      <Circle size={20} color="var(--accent-primary)" />
                    )}
                    <div>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: '0.92rem',
                          textDecoration: rem.completed ? 'line-through' : 'none'
                        }}
                      >
                        {rem.title}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        {rem.day} • {rem.time} — {rem.note}
                      </div>
                    </div>
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="badge">{rem.category}</span>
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
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
