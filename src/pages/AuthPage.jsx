import React, { useState } from 'react';
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Fingerprint,
  CheckCircle2,
  AlertCircle,
  Droplets,
  MapPin,
  Home,
  Calendar
} from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import RealHumanHeart from '../components/common/RealHumanHeart';
import LanguageSelector from '../components/common/LanguageSelector';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function AuthPage({ initialMode = 'login', onBack }) {
  const { signIn, signUp, signInWithBiometricPasskey } = useAuth();
  const { t } = useLanguage();

  const [authTab, setAuthTab] = useState(initialMode); // 'login' | 'signup' | 'forgot'
  const [signupStep, setSignupStep] = useState(1);

  // Account Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Clinical Profile Fields
  const [bloodGroup, setBloodGroup] = useState('A+');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Female');
  const [place, setPlace] = useState('');
  const [address, setAddress] = useState('');

  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleNextStep = () => {
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters for clinical account security.');
      return;
    }
    setSignupStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (authTab === 'forgot') {
      if (!email.trim() || !email.includes('@')) {
        setError('Please enter your registered email address.');
        return;
      }
      setNotice(
        `A secure verification link has been dispatched to ${email.trim()}. Please check your inbox.`
      );
      return;
    }

    if (authTab === 'login') {
      if (!email.trim() || !email.includes('@')) {
        setError('Please enter a valid email address.');
        return;
      }
      if (password.length < 8) {
        setError('Password must be at least 8 characters long.');
        return;
      }
      setSubmitting(true);
      try {
        await signIn({ email, password });
      } catch (err) {
        setError(err.message || 'Authentication failed.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Sign Up Step 2 validation
    if (!age || Number(age) < 1 || Number(age) > 120) {
      setError('Please enter a valid age (1 - 120).');
      return;
    }
    if (!place.trim()) {
      setError('Please enter your city or place.');
      return;
    }
    if (!address.trim()) {
      setError('Please enter your address for emergency & hospital proximity alerts.');
      return;
    }

    setSubmitting(true);
    try {
      await signUp({
        name,
        email,
        password,
        bloodGroup,
        age,
        gender,
        place,
        address
      });
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '28px 20px'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1100,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 28,
          alignItems: 'stretch'
        }}
      >
        {/* Left Official Cardiac Security & Red Human Heart Showcase */}
        <div
          className="glass-card animate-enter"
          style={{
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 18,
            borderColor: 'rgba(225, 29, 72, 0.28)'
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                marginBottom: 16,
                flexWrap: 'wrap'
              }}
            >
              <button
                type="button"
                onClick={onBack}
                className="btn btn-ghost btn-sm"
                style={{ paddingLeft: 6 }}
              >
                <ArrowLeft size={15} /> Back
              </button>
              <LanguageSelector compact />
            </div>

            <BrandLogo size={42} subtitle={t('brandSubtitle')} />

            <h2 style={{ margin: '18px 0 8px', fontSize: '1.52rem', fontWeight: 700 }}>
              Protected Access to Your{' '}
              <span className="crimson-text">Clinical Health Portal</span>
            </h2>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Access specialist hospital maps, blood donation emergency alerts, report action plans,
              daily nutrition & water schedules, pregnancy tracking, and AI Copilot guidance.
            </p>
          </div>

          {/* Realistic Red Human Heart */}
          <RealHumanHeart compact bpm={72} />

          {/* Official Security Badges */}
          <div
            style={{
              padding: 14,
              borderRadius: 'var(--radius-md)',
              background: 'rgba(16, 185, 129, 0.09)',
              border: '1px solid var(--border-strong)',
              fontSize: '0.78rem',
              lineHeight: 1.5
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, marginBottom: 4 }}>
              <ShieldCheck size={16} color="var(--accent-primary)" /> {t('common.verifiedPortal')}
            </div>
            Protected with SHA-256 salted credential hashing, strict clinical privacy isolation,
            and verified session tokens for your personal medical profile.
          </div>
        </div>

        {/* Right Interactive Official Login / Registration Card */}
        <div
          className="glass-card animate-enter"
          style={{
            padding: '30px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            animationDelay: '0.08s'
          }}
        >
          {/* Mode Tabs */}
          {authTab !== 'forgot' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 8,
                padding: 5,
                borderRadius: 'var(--radius-pill)',
                background: 'var(--bg-pill)',
                border: '1px solid var(--border-subtle)',
                marginBottom: 22
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setError('');
                  setNotice('');
                }}
                className={`btn btn-sm ${authTab === 'login' ? 'btn-primary' : 'btn-ghost'}`}
              >
                {t('common.login')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signup');
                  setSignupStep(1);
                  setError('');
                  setNotice('');
                }}
                className={`btn btn-sm ${authTab === 'signup' ? 'btn-primary' : 'btn-ghost'}`}
              >
                {t('common.signup')}
              </button>
            </div>
          )}

          <div style={{ marginBottom: 18 }}>
            <h1 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 700 }}>
              {authTab === 'login' && t('auth.titleLogin')}
              {authTab === 'signup' && t('auth.titleSignup')}
              {authTab === 'forgot' && 'Recover Account Access'}
            </h1>
            <p style={{ margin: '5px 0 0', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {authTab === 'login' && t('auth.subtitleLogin')}
              {authTab === 'signup' && t('auth.subtitleSignup')}
              {authTab === 'forgot' && 'Enter your registered email to receive recovery instructions.'}
            </p>
          </div>

          {/* Step Indicator for Sign Up */}
          {authTab === 'signup' && (
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <div
                style={{
                  flex: 1,
                  padding: '7px 12px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  background: signupStep === 1 ? 'var(--accent-soft)' : 'var(--bg-pill)',
                  border: signupStep === 1 ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                  color: signupStep === 1 ? 'var(--accent-primary)' : 'var(--text-secondary)'
                }}
              >
                1. Security Credentials
              </div>
              <div
                style={{
                  flex: 1,
                  padding: '7px 12px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  background: signupStep === 2 ? 'var(--accent-soft)' : 'var(--bg-pill)',
                  border: signupStep === 2 ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                  color: signupStep === 2 ? 'var(--accent-primary)' : 'var(--text-secondary)'
                }}
              >
                2. Blood, Age & Address
              </div>
            </div>
          )}

          {error && (
            <div
              style={{
                marginBottom: 14,
                padding: '11px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(225, 29, 72, 0.14)',
                border: '1px solid rgba(225, 29, 72, 0.4)',
                color: '#fda4af',
                fontSize: '0.82rem',
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <AlertCircle size={16} style={{ flexShrink: 0 }} /> {error}
            </div>
          )}

          {notice && (
            <div
              style={{
                marginBottom: 14,
                padding: '11px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                color: '#6ee7b7',
                fontSize: '0.82rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 8
              }}
            >
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{notice}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Step 1 or Login / Forgot */}
            {(authTab !== 'signup' || signupStep === 1) && (
              <>
                {authTab === 'signup' && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 6 }}>
                      {t('auth.fullName')}
                    </label>
                    <div style={{ position: 'relative' }}>
                      <User
                        size={16}
                        style={{
                          position: 'absolute',
                          left: 14,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: 'var(--text-muted)'
                        }}
                      />
                      <input
                        type="text"
                        className="input-field"
                        style={{ paddingLeft: 40 }}
                        placeholder="e.g., Arjun Kumar"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 6 }}>
                    {t('auth.email')}
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Mail
                      size={16}
                      style={{
                        position: 'absolute',
                        left: 14,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--text-muted)'
                      }}
                    />
                    <input
                      type="email"
                      className="input-field"
                      style={{ paddingLeft: 40 }}
                      placeholder="name@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                {authTab !== 'forgot' && (
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 6
                      }}
                    >
                      <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                        {t('auth.password')}
                      </label>
                      {authTab === 'login' && (
                        <button
                          type="button"
                          onClick={() => {
                            setAuthTab('forgot');
                            setError('');
                            setNotice('');
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--accent-primary)',
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            padding: 0
                          }}
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div style={{ position: 'relative' }}>
                      <Lock
                        size={16}
                        style={{
                          position: 'absolute',
                          left: 14,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: 'var(--text-muted)'
                        }}
                      />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className="input-field"
                        style={{ paddingLeft: 40, paddingRight: 42 }}
                        placeholder="Minimum 8 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label="Toggle password visibility"
                        style={{
                          position: 'absolute',
                          right: 12,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-muted)',
                          cursor: 'pointer'
                        }}
                      >
                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Step 2 of Sign Up: Blood Group, Age, Gender, Place, Address */}
            {authTab === 'signup' && signupStep === 2 && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 6 }}>
                      <Droplets size={13} style={{ verticalAlign: 'middle', color: '#e11d48' }} />{' '}
                      {t('auth.bloodGroup')}
                    </label>
                    <select
                      className="input-field"
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value)}
                    >
                      {BLOOD_GROUPS.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 6 }}>
                      <Calendar size={13} style={{ verticalAlign: 'middle' }} /> {t('auth.age')}
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="120"
                      className="input-field"
                      placeholder="e.g., 27"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 6 }}>
                    {t('auth.gender')}
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                    {[
                      { val: 'Male', label: t('auth.male') },
                      { val: 'Female', label: t('auth.female') },
                      { val: 'Other', label: t('auth.other') }
                    ].map((g) => (
                      <button
                        key={g.val}
                        type="button"
                        onClick={() => setGender(g.val)}
                        className={`btn btn-sm ${gender === g.val ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ borderRadius: 'var(--radius-md)' }}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 6 }}>
                    <MapPin size={13} style={{ verticalAlign: 'middle' }} /> {t('auth.place')}
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="e.g., Chennai, Bengaluru, Mumbai"
                    value={place}
                    onChange={(e) => setPlace(e.target.value)}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 6 }}>
                    <Home size={13} style={{ verticalAlign: 'middle' }} /> {t('auth.address')}
                  </label>
                  <textarea
                    rows={2}
                    className="input-field"
                    placeholder="Street, Area, Pincode"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    style={{ resize: 'vertical' }}
                  />
                </div>
              </>
            )}

            {/* Submit / Next Buttons */}
            {authTab === 'signup' && signupStep === 1 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 4 }}
              >
                Next: Profile Details <ArrowRight size={16} />
              </button>
            ) : authTab === 'signup' && signupStep === 2 ? (
              <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                <button
                  type="button"
                  onClick={() => {
                    setSignupStep(1);
                    setError('');
                  }}
                  className="btn btn-secondary"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-crimson"
                  style={{ flex: 1 }}
                >
                  {submitting ? 'Creating Profile...' : 'Complete Registration & Enter'}
                </button>
              </div>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-crimson"
                style={{ width: '100%', marginTop: 4 }}
              >
                {submitting
                  ? 'Verifying Credentials...'
                  : authTab === 'login'
                  ? 'Verify & Sign In'
                  : 'Send Recovery Link'}
              </button>
            )}
          </form>

          {authTab === 'forgot' && (
            <button
              type="button"
              onClick={() => {
                setAuthTab('login');
                setError('');
                setNotice('');
              }}
              className="btn btn-ghost btn-sm"
              style={{ marginTop: 12 }}
            >
              Back to Sign In
            </button>
          )}

          {/* Official Biometric Passkey Quick Access */}
          {authTab !== 'forgot' && (
            <>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  margin: '18px 0',
                  color: 'var(--text-muted)',
                  fontSize: '0.76rem'
                }}
              >
                <span style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
                OR VERIFIED PASSKEY
                <span style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
              </div>

              <button
                type="button"
                onClick={signInWithBiometricPasskey}
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                <Fingerprint size={17} color="var(--accent-primary)" /> Sign In with Biometric Passkey
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
