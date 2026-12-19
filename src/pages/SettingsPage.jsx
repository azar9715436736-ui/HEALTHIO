import React, { useState } from 'react';
import { User, CheckCircle2, Globe, ShieldCheck } from 'lucide-react';
import ThemeCustomizer from '../components/common/ThemeCustomizer';
import LanguageSelector from '../components/common/LanguageSelector';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function SettingsPage() {
  const { user, updateProfile } = useAuth();
  const { t } = useLanguage();

  const [name, setName] = useState(user?.name || '');
  const [bloodGroup, setBloodGroup] = useState(user?.bloodGroup || 'A+');
  const [age, setAge] = useState(user?.age || '28');
  const [gender, setGender] = useState(user?.gender || 'Female');
  const [place, setPlace] = useState(user?.place || 'Chennai');
  const [address, setAddress] = useState(user?.address || '');
  const [wellnessGoal, setWellnessGoal] = useState(
    user?.wellnessGoal || 'Cardiovascular, Hydration & Preventive Wellness'
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || user?.name,
      bloodGroup,
      age,
      gender,
      place: place.trim() || 'Chennai',
      address: address.trim(),
      wellnessGoal
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2600);
  };

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="glass-card" style={{ padding: 24 }}>
        <span className="badge" style={{ marginBottom: 8 }}>
          <User size={13} /> CLINICAL PROFILE, LANGUAGE & THEME
        </span>
        <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 700 }}>
          {t('nav.settings')}
        </h1>
        <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Keep your Blood Group, Age, Gender, Place, and Address up to date for blood donation
          matching and nearby specialist hospital routing.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
          gap: 20,
          alignItems: 'start'
        }}
      >
        {/* Full Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="glass-card"
          style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 700 }}>Member Health Profile</h2>
            <span className="badge badge-success">
              <ShieldCheck size={12} /> Verified
            </span>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 5 }}>
              {t('auth.fullName')}
            </label>
            <input
              type="text"
              className="input-field"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 5 }}>
              {t('auth.email')}
            </label>
            <input type="email" className="input-field" value={user?.email || ''} disabled />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 5 }}>
                {t('auth.bloodGroup')}
              </label>
              <select
                className="input-field"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
              >
                {BLOOD_GROUPS.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 5 }}>
                {t('auth.age')}
              </label>
              <input
                type="number"
                min="1"
                max="120"
                className="input-field"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 5 }}>
                {t('auth.gender')}
              </label>
              <select
                className="input-field"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="Male">{t('auth.male')}</option>
                <option value="Female">{t('auth.female')}</option>
                <option value="Other">{t('auth.other')}</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 5 }}>
              {t('auth.place')}
            </label>
            <input
              type="text"
              className="input-field"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 5 }}>
              {t('auth.address')}
            </label>
            <textarea
              rows={2}
              className="input-field"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 5 }}>
              Primary Wellness Goal
            </label>
            <input
              type="text"
              className="input-field"
              value={wellnessGoal}
              onChange={(e) => setWellnessGoal(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
            <button type="submit" className="btn btn-primary">
              {t('common.saveChanges')}
            </button>
            {savedNotice && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.82rem',
                  color: 'var(--success)',
                  fontWeight: 600
                }}
              >
                <CheckCircle2 size={16} /> Profile updated
              </span>
            )}
          </div>
        </form>

        {/* Language & Theme Studio */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="glass-card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <Globe size={18} color="var(--accent-primary)" />
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
                Global & Regional Language
              </h2>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Switch HEALTHIO interface language across English, Tamil, Hindi, Telugu, Malayalam,
              Kannada, Bengali, Marathi, Spanish, French, Arabic & Chinese.
            </p>
            <LanguageSelector />
          </div>

          <div className="glass-card" style={{ padding: 24 }}>
            <h2 style={{ margin: '0 0 14px', fontSize: '1.1rem', fontWeight: 700 }}>
              Theme & Color Customizer
            </h2>
            <ThemeCustomizer />
          </div>
        </div>
      </div>
    </div>
  );
}
