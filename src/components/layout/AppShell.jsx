import React, { useState } from 'react';
import {
  LayoutDashboard,
  MapPin,
  Droplets,
  FileSearch,
  Utensils,
  Baby,
  Pill,
  BookOpen,
  Settings,
  Search,
  Sun,
  Moon,
  LogOut,
  Menu,
  X,
  Palette,
  Bot,
  ShieldCheck
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import ThemeCustomizer from '../common/ThemeCustomizer';
import LanguageSelector from '../common/LanguageSelector';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export default function AppShell({
  activePage,
  onNavigate,
  globalSearch,
  onGlobalSearchChange,
  onGlobalSearchSubmit,
  matchingBloodAlertsCount = 0,
  onOpenCopilot,
  children
}) {
  const { mode, toggleMode } = useTheme();
  const { user, signOut } = useAuth();
  const { t } = useLanguage();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [themeDrawerOpen, setThemeDrawerOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
    { id: 'hospitalMap', label: t('nav.hospitalMap'), icon: MapPin },
    { id: 'bloodAlerts', label: t('nav.bloodAlerts'), icon: Droplets },
    { id: 'reportAnalyzer', label: t('nav.reportAnalyzer'), icon: FileSearch },
    { id: 'dailyWellness', label: t('nav.dailyWellness'), icon: Utensils },
    { id: 'pregnancyCare', label: t('nav.pregnancyCare'), icon: Baby },
    { id: 'medicines', label: t('nav.medicines'), icon: Pill },
    { id: 'education', label: t('nav.education'), icon: BookOpen },
    { id: 'settings', label: t('nav.settings'), icon: Settings }
  ];

  const initials = (user?.name || 'H')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleNav = (id) => {
    onNavigate(id);
    setSidebarOpen(false);
  };

  return (
    <div className="app-shell">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(2, 10, 8, 0.65)',
            zIndex: 35
          }}
        />
      )}

      {/* LEFT Navigation Sidebar — All Options on the Left */}
      <aside className={`app-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '2px 4px 20px'
            }}
          >
            <BrandLogo size={36} subtitle={t('brandSubtitle')} />
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setSidebarOpen(false)}
              style={{ display: sidebarOpen ? 'inline-flex' : 'none', padding: 6 }}
              aria-label="Close navigation menu"
            >
              <X size={18} />
            </button>
          </div>

          <nav aria-label="Main navigation" style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;
              const isBlood = item.id === 'bloodAlerts';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '10px 13px',
                    borderRadius: 'var(--radius-md)',
                    border: active
                      ? '1px solid var(--border-strong)'
                      : '1px solid transparent',
                    background: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    fontWeight: active ? 600 : 500,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textAlign: 'left'
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                    <Icon size={17} color={isBlood ? '#fb7185' : undefined} />
                    <span>{item.label}</span>
                  </span>
                  {isBlood && matchingBloodAlertsCount > 0 && (
                    <span
                      className="mono-num"
                      style={{
                        fontSize: '0.7rem',
                        padding: '2px 7px',
                        borderRadius: 999,
                        background: '#e11d48',
                        color: '#ffffff',
                        fontWeight: 700
                      }}
                    >
                      {matchingBloodAlertsCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Patient Card & Sign Out */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
          <div
            style={{
              padding: 12,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-pill)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.74rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.45
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 4
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 700, color: 'var(--accent-primary)' }}>
                <ShieldCheck size={14} /> Blood Group
              </span>
              <span className="badge badge-crimson" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>
                {user?.bloodGroup || 'A+'}
              </span>
            </div>
            <div>{user?.place || 'Chennai'} • Age {user?.age || '28'}</div>
          </div>

          <button
            type="button"
            onClick={signOut}
            className="btn btn-secondary btn-sm"
            style={{ width: '100%', borderRadius: 'var(--radius-md)', justifyContent: 'center' }}
          >
            <LogOut size={15} /> {t('common.signOut')}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="app-main">
        <header className="app-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="btn btn-secondary btn-sm mobile-menu-btn"
              aria-label="Open navigation menu"
              style={{ padding: 8 }}
            >
              <Menu size={18} />
            </button>

            {/* Global Search Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onGlobalSearchSubmit(globalSearch);
              }}
              style={{ position: 'relative', flex: 1, maxWidth: 420 }}
            >
              <Search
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
                type="search"
                className="input-field"
                style={{ paddingLeft: 40, paddingTop: 8, paddingBottom: 8, borderRadius: 999 }}
                placeholder={t('common.searchPlaceholder')}
                value={globalSearch}
                onChange={(e) => onGlobalSearchChange(e.target.value)}
              />
            </form>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
            <LanguageSelector compact />

            <button
              type="button"
              onClick={() => setThemeDrawerOpen((prev) => !prev)}
              className="btn btn-secondary btn-sm"
              title="Customize theme colors"
            >
              <Palette size={15} />
            </button>

            <button
              type="button"
              onClick={toggleMode}
              className="btn btn-secondary btn-sm"
              aria-label="Toggle dark and light mode"
            >
              {mode === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              type="button"
              onClick={onOpenCopilot}
              className="btn btn-primary btn-sm"
            >
              <Bot size={15} /> {t('common.aiCopilot')}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('settings')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '4px 11px 4px 5px',
                borderRadius: 999,
                background: 'var(--bg-pill)',
                border: '1px solid var(--border-subtle)',
                cursor: 'pointer',
                color: 'var(--text-primary)'
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #e11d48, #10b981)',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  display: 'grid',
                  placeItems: 'center'
                }}
              >
                {initials}
              </span>
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                {user?.name?.split(' ')[0] || 'Member'}
              </span>
            </button>
          </div>
        </header>

        {/* Quick Theme Customizer Popover */}
        {themeDrawerOpen && (
          <div
            className="glass-card animate-enter"
            style={{
              position: 'fixed',
              top: 72,
              right: 24,
              width: 'min(360px, calc(100vw - 32px))',
              padding: 20,
              zIndex: 60,
              borderColor: 'var(--border-strong)'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 14
              }}
            >
              <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Appearance & Colors</span>
              <button
                type="button"
                onClick={() => setThemeDrawerOpen(false)}
                className="btn btn-ghost btn-sm"
                style={{ padding: 4 }}
              >
                <X size={16} />
              </button>
            </div>
            <ThemeCustomizer />
          </div>
        )}

        <main className="app-content">{children}</main>
      </div>

      {/* Floating Right-Edge AI Health Copilot Button */}
      <button
        type="button"
        onClick={onOpenCopilot}
        className="copilot-right-fab"
        aria-label="Open Right-Side AI Health Copilot"
      >
        <Bot size={19} />
        <span>{t('common.aiCopilot')}</span>
      </button>
    </div>
  );
}
