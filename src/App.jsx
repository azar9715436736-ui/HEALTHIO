import React, { useEffect, useMemo, useState } from 'react';
import AnimatedBackground from './components/common/AnimatedBackground';
import AppShell from './components/layout/AppShell';
import CopilotDrawer from './components/layout/CopilotDrawer';
import WelcomePage from './pages/WelcomePage';
import LoadingPage from './pages/LoadingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import HospitalMapPage from './pages/HospitalMapPage';
import BloodAlertPage from './pages/BloodAlertPage';
import ReportAnalyzerPage from './pages/ReportAnalyzerPage';
import DailyWellnessPage from './pages/DailyWellnessPage';
import PregnancyCarePage from './pages/PregnancyCarePage';
import MedicinesPage from './pages/MedicinesPage';
import EducationPage from './pages/EducationPage';
import SettingsPage from './pages/SettingsPage';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { INITIAL_CONVERSATIONS, INITIAL_REMINDERS } from './data/healthData';
import {
  INITIAL_BLOOD_REQUESTS,
  INITIAL_REGISTERED_DONORS,
  BLOOD_COMPATIBILITY_DONORS
} from './data/clinicalNetworkData';

function HealthioRouter() {
  const { isAuthenticated, user } = useAuth();
  const [stage, setStage] = useState('welcome'); // 'welcome' | 'loading' | 'auth'
  const [authMode, setAuthMode] = useState('login');
  const [activePage, setActivePage] = useState('dashboard');

  const [globalSearch, setGlobalSearch] = useState('');
  const [medicineSearchSeed, setMedicineSearchSeed] = useState('');
  const [hospitalSpecialtySeed, setHospitalSpecialtySeed] = useState('all');

  // Right-Side AI Copilot Drawer State
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState('');

  const [conversations, setConversations] = useState(() => {
    try {
      const saved = localStorage.getItem('healthio_conversations_v2');
      return saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
    } catch {
      return INITIAL_CONVERSATIONS;
    }
  });
  const [activeConvId, setActiveConvId] = useState(() => conversations[0]?.id || null);

  const [reminders, setReminders] = useState(() => {
    try {
      const saved = localStorage.getItem('healthio_reminders_v2');
      return saved ? JSON.parse(saved) : INITIAL_REMINDERS;
    } catch {
      return INITIAL_REMINDERS;
    }
  });

  const [waterLiters, setWaterLiters] = useState(() => {
    const saved = localStorage.getItem('healthio_water_liters_v1');
    return saved ? Number(saved) : 1.25;
  });

  const [bloodRequests, setBloodRequests] = useState(() => {
    try {
      const saved = localStorage.getItem('healthio_blood_requests_v1');
      return saved ? JSON.parse(saved) : INITIAL_BLOOD_REQUESTS;
    } catch {
      return INITIAL_BLOOD_REQUESTS;
    }
  });

  useEffect(() => {
    localStorage.setItem('healthio_conversations_v2', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem('healthio_reminders_v2', JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem('healthio_water_liters_v1', String(waterLiters));
  }, [waterLiters]);

  useEffect(() => {
    localStorage.setItem('healthio_blood_requests_v1', JSON.stringify(bloodRequests));
  }, [bloodRequests]);

  const donors = useMemo(() => {
    if (!user) return INITIAL_REGISTERED_DONORS;
    const userAsDonor = {
      id: user.id || 'usr_current',
      name: `${user.name} (You)`,
      bloodGroup: user.bloodGroup || 'A+',
      place: user.place || 'Chennai',
      age: user.age || 28,
      available: true,
      lastDonated: 'Active Profile'
    };
    return [userAsDonor, ...INITIAL_REGISTERED_DONORS];
  }, [user]);

  const matchingBloodAlertsCount = useMemo(() => {
    const group = user?.bloodGroup || 'A+';
    return bloodRequests.filter((req) => {
      const accepted = BLOOD_COMPATIBILITY_DONORS[req.bloodGroup] || [req.bloodGroup];
      return req.bloodGroup === group || accepted.includes(group);
    }).length;
  }, [bloodRequests, user?.bloodGroup]);

  const handleToggleReminder = (id) => {
    setReminders((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleAddReminder = (newItem) => {
    setReminders((prev) => [newItem, ...prev]);
  };

  const handleDeleteReminder = (id) => {
    setReminders((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddBloodRequest = (newReq) => {
    setBloodRequests((prev) => [newReq, ...prev]);
  };

  const handlePledgeDonate = (reqId, donorName) => {
    setBloodRequests((prev) =>
      prev.map((req) =>
        req.id === reqId && !req.pledgedDonors.includes(donorName)
          ? { ...req, pledgedDonors: [...req.pledgedDonors, donorName] }
          : req
      )
    );
  };

  // Opens Right-Side AI Copilot Drawer with an optional prompt
  const handleAskCopilot = (promptText) => {
    if (promptText) {
      setPendingPrompt(promptText);
    }
    setCopilotOpen(true);
  };

  const handleGlobalSearchSubmit = (term) => {
    const clean = term.trim();
    if (!clean) return;
    if (/hospital|doctor|heart|cardio|neuro|ortho|clinic/i.test(clean)) {
      setActivePage('hospitalMap');
      return;
    }
    setMedicineSearchSeed(clean);
    setActivePage('medicines');
  };

  const handleOpenHospitalSpecialty = (specId) => {
    setHospitalSpecialtySeed(specId || 'all');
    setActivePage('hospitalMap');
  };

  // Unauthenticated Flow: Welcome -> Loading Screen -> Login/Profile Registration
  if (!isAuthenticated) {
    if (stage === 'loading') {
      return <LoadingPage onComplete={() => setStage('auth')} />;
    }
    if (stage === 'auth') {
      return <AuthPage initialMode={authMode} onBack={() => setStage('welcome')} />;
    }
    return (
      <WelcomePage
        onGetStarted={() => {
          setAuthMode('login');
          setStage('loading');
        }}
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setStage('loading');
        }}
      />
    );
  }

  return (
    <>
      <AppShell
        activePage={activePage}
        onNavigate={setActivePage}
        globalSearch={globalSearch}
        onGlobalSearchChange={setGlobalSearch}
        onGlobalSearchSubmit={handleGlobalSearchSubmit}
        matchingBloodAlertsCount={matchingBloodAlertsCount}
        onOpenCopilot={() => setCopilotOpen(true)}
      >
        {activePage === 'dashboard' && (
          <DashboardPage
            onNavigate={setActivePage}
            onAskCopilot={handleAskCopilot}
            waterLiters={waterLiters}
            matchingBloodAlertsCount={matchingBloodAlertsCount}
            reminders={reminders}
            onToggleReminder={handleToggleReminder}
          />
        )}

        {activePage === 'hospitalMap' && (
          <HospitalMapPage
            key={hospitalSpecialtySeed}
            initialSpecialty={hospitalSpecialtySeed}
            onAskCopilot={handleAskCopilot}
          />
        )}

        {activePage === 'bloodAlerts' && (
          <BloodAlertPage
            bloodRequests={bloodRequests}
            onAddBloodRequest={handleAddBloodRequest}
            onPledgeDonate={handlePledgeDonate}
            donors={donors}
          />
        )}

        {activePage === 'reportAnalyzer' && (
          <ReportAnalyzerPage
            onOpenHospitalSpecialty={handleOpenHospitalSpecialty}
            onAskCopilot={handleAskCopilot}
          />
        )}

        {activePage === 'dailyWellness' && (
          <DailyWellnessPage
            waterLiters={waterLiters}
            onAddWater={(amt) => setWaterLiters((prev) => Number((prev + amt).toFixed(2)))}
            onResetWater={() => setWaterLiters(0)}
            reminders={reminders}
            onToggleReminder={handleToggleReminder}
            onAddReminder={handleAddReminder}
            onDeleteReminder={handleDeleteReminder}
            onAskCopilot={handleAskCopilot}
          />
        )}

        {activePage === 'pregnancyCare' && (
          <PregnancyCarePage
            onAskCopilot={handleAskCopilot}
            onFindMaternityHospitals={() => handleOpenHospitalSpecialty('maternity')}
          />
        )}

        {activePage === 'medicines' && (
          <MedicinesPage
            key={medicineSearchSeed}
            initialQuery={medicineSearchSeed}
            onAskAboutMedicine={handleAskCopilot}
          />
        )}

        {activePage === 'education' && <EducationPage onAskCopilot={handleAskCopilot} />}

        {activePage === 'settings' && <SettingsPage />}
      </AppShell>

      {/* Right-Side AI Health Copilot Drawer */}
      <CopilotDrawer
        isOpen={copilotOpen}
        onClose={() => setCopilotOpen(false)}
        conversations={conversations}
        setConversations={setConversations}
        activeConvId={activeConvId}
        setActiveConvId={setActiveConvId}
        pendingPrompt={pendingPrompt}
        onClearPendingPrompt={() => setPendingPrompt('')}
      />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <AnimatedBackground />
          <HealthioRouter />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
