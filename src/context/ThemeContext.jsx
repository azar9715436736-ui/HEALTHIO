import React, { createContext, useContext, useEffect, useState } from 'react';

export const ACCENT_PRESETS = [
  {
    id: 'emerald-crimson',
    name: 'Clinical Emerald & Crimson',
    primary: '#10B981',
    secondary: '#14B8A6',
    tertiary: '#E11D48',
    glow: 'rgba(16, 185, 129, 0.34)',
    soft: 'rgba(16, 185, 129, 0.13)'
  },
  {
    id: 'rose-cardio',
    name: 'Cardio Crimson',
    primary: '#E11D48',
    secondary: '#FB7185',
    tertiary: '#10B981',
    glow: 'rgba(225, 29, 72, 0.34)',
    soft: 'rgba(225, 29, 72, 0.13)'
  },
  {
    id: 'cyan-teal',
    name: 'Neural Cyan',
    primary: '#00E5FF',
    secondary: '#00D2A8',
    tertiary: '#2563EB',
    glow: 'rgba(0, 229, 255, 0.35)',
    soft: 'rgba(0, 229, 255, 0.13)'
  },
  {
    id: 'cobalt-clinical',
    name: 'Clinical Cobalt',
    primary: '#3B82F6',
    secondary: '#10B981',
    tertiary: '#1D4ED8',
    glow: 'rgba(59, 130, 246, 0.34)',
    soft: 'rgba(59, 130, 246, 0.13)'
  },
  {
    id: 'violet-pulse',
    name: 'Quantum Violet',
    primary: '#8B5CF6',
    secondary: '#14B8A6',
    tertiary: '#6366F1',
    glow: 'rgba(139, 92, 246, 0.34)',
    soft: 'rgba(139, 92, 246, 0.13)'
  }
];

const ThemeContext = createContext(null);

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(16, 185, 129, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => localStorage.getItem('healthio_theme_mode') || 'dark');
  const [accentId, setAccentId] = useState(
    () => localStorage.getItem('healthio_accent_id') || 'emerald-crimson'
  );
  const [customColor, setCustomColor] = useState(
    () => localStorage.getItem('healthio_custom_accent') || '#10B981'
  );
  const [animationsEnabled, setAnimationsEnabled] = useState(() => {
    const saved = localStorage.getItem('healthio_animations');
    return saved === null ? true : saved === 'true';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    localStorage.setItem('healthio_theme_mode', mode);
  }, [mode]);

  useEffect(() => {
    const root = document.documentElement;
    if (accentId === 'custom') {
      root.style.setProperty('--accent-primary', customColor);
      root.style.setProperty('--accent-secondary', '#14B8A6');
      root.style.setProperty('--accent-glow', hexToRgba(customColor, 0.34));
      root.style.setProperty('--accent-soft', hexToRgba(customColor, 0.13));
    } else {
      const preset = ACCENT_PRESETS.find((p) => p.id === accentId) || ACCENT_PRESETS[0];
      root.style.setProperty('--accent-primary', preset.primary);
      root.style.setProperty('--accent-secondary', preset.secondary);
      root.style.setProperty('--accent-tertiary', preset.tertiary);
      root.style.setProperty('--accent-glow', preset.glow);
      root.style.setProperty('--accent-soft', preset.soft);
    }
    localStorage.setItem('healthio_accent_id', accentId);
    localStorage.setItem('healthio_custom_accent', customColor);
  }, [accentId, customColor]);

  useEffect(() => {
    localStorage.setItem('healthio_animations', String(animationsEnabled));
  }, [animationsEnabled]);

  const toggleMode = () => setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        accentId,
        setAccentId,
        customColor,
        setCustomColor,
        animationsEnabled,
        setAnimationsEnabled,
        presets: ACCENT_PRESETS
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
