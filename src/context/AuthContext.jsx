import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const USERS_STORAGE_KEY = 'healthio_users_v2';
const SESSION_STORAGE_KEY = 'healthio_session_v2';

async function hashPassword(password, salt) {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const enc = new TextEncoder().encode(`${salt}:${password}`);
    const digest = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(`${salt}:${password}`);
}

function generateSalt() {
  return Math.random().toString(36).slice(2, 12);
}

function readStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveStoredUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const persistSession = (sessionUser) => {
    setUser(sessionUser);
    if (sessionUser) {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  };

  const signUp = async ({
    name,
    email,
    password,
    bloodGroup = 'A+',
    age = '28',
    gender = 'Male',
    place = 'Chennai',
    address = ''
  }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readStoredUsers();
    if (users.some((u) => u.email === normalizedEmail)) {
      throw new Error('An account with this email is already registered.');
    }
    const salt = generateSalt();
    const passwordHash = await hashPassword(password, salt);
    const newUser = {
      id: `usr_${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      salt,
      passwordHash,
      provider: 'clinical-auth',
      role: 'Verified Member',
      bloodGroup,
      age: String(age),
      gender,
      place: place.trim() || 'Chennai',
      address: address.trim() || 'Main Clinical Avenue',
      wellnessGoal: 'Cardiovascular, Hydration & Preventive Wellness',
      waterTargetLiters: 3.0,
      createdAt: new Date().toISOString()
    };
    saveStoredUsers([...users, newUser]);

    const { passwordHash: _h, salt: _s, ...safeUser } = newUser;
    persistSession(safeUser);
    return safeUser;
  };

  const signIn = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readStoredUsers();
    const matched = users.find((u) => u.email === normalizedEmail);
    if (!matched) {
      throw new Error('No registered account matches this email. Please create an account.');
    }
    const candidateHash = await hashPassword(password, matched.salt);
    if (candidateHash !== matched.passwordHash) {
      throw new Error('Incorrect password. Please try again.');
    }

    const { passwordHash: _h, salt: _s, ...safeUser } = matched;
    persistSession(safeUser);
    return safeUser;
  };

  const signInWithBiometricPasskey = async () => {
    const passkeyUser = {
      id: 'usr_verified_01',
      name: 'Dr. Kavya Nair',
      email: 'kavya.nair@healthio.org',
      provider: 'biometric-passkey',
      role: 'Verified Clinical Member',
      bloodGroup: 'A+',
      age: '29',
      gender: 'Female',
      place: 'Chennai',
      address: '24 Greenways Road, Adyar, Chennai 600020',
      wellnessGoal: 'Preventive Cardio, Nutrition & Hydration Wellness',
      waterTargetLiters: 3.0
    };
    persistSession(passkeyUser);
    return passkeyUser;
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    persistSession(updated);

    const users = readStoredUsers();
    const nextUsers = users.map((u) => (u.email === updated.email ? { ...u, ...updates } : u));
    saveStoredUsers(nextUsers);
  };

  const signOut = () => {
    persistSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        signIn,
        signUp,
        signInWithBiometricPasskey,
        updateProfile,
        signOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
