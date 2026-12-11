import React, { useCallback, useState } from 'react';
import { ScreenId } from './types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppDataProvider } from './context/AppDataContext';
import { AppShell } from './components/AppShell';
import { HomeScreen } from './components/HomeScreen';
import { NotesLibraryScreen } from './components/NotesLibraryScreen';
import { TestPortalScreen } from './components/TestPortalScreen';
import { ResultsRankScreen } from './components/ResultsRankScreen';
import { AllServicesScreen } from './components/AllServicesScreen';
import { AdminPublishScreen } from './components/AdminPublishScreen';

function RajNetCenterApp() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [preferredTestMode, setPreferredTestMode] = useState<'daily' | 'weekly'>('daily');

  const handleNavigate = useCallback(
    (screen: ScreenId, options?: { testMode?: 'daily' | 'weekly' }) => {
      if (options?.testMode) {
        setPreferredTestMode(options.testMode);
      }
      setActiveScreen(screen);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  return (
    <AppShell activeScreen={activeScreen} onNavigate={handleNavigate}>
      {activeScreen === 'home' && <HomeScreen onNavigate={handleNavigate} />}
      {activeScreen === 'notes' && <NotesLibraryScreen />}
      {activeScreen === 'tests' && <TestPortalScreen initialMode={preferredTestMode} />}
      {activeScreen === 'results' && <ResultsRankScreen />}
      {activeScreen === 'services' && <AllServicesScreen />}
      {activeScreen === 'admin' && <AdminPublishScreen />}
    </AppShell>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppDataProvider>
        <RajNetCenterApp />
      </AppDataProvider>
    </ErrorBoundary>
  );
}
