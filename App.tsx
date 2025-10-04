
import React, { useState } from 'react';
import Header from './components/Header';
import ArchitecturalDiagram from './components/ArchitecturalDiagram';
import DefenseReport from './components/DefenseReport';
import OsintDashboard from './components/OsintDashboard';
import ForensicDashboard from './components/ForensicDashboard';
import SimulatedTerminal from './components/SimulatedTerminal';
import DifficultySelector from './components/DifficultySelector';
import Tabs from './components/Tabs';
import Sources from './components/Sources';
import AuthPage from './components/AuthPage';
import WelcomePage from './components/WelcomePage';
import ThreatBriefingPage from './components/ThreatBriefingPage';

import type { Difficulty } from './types';
import {
  ServerIcon,
  ShieldIcon,
  TerminalIcon,
  InvestigateIcon,
  IntelIcon,
} from './components/icons';

type AppState = 'auth' | 'welcome' | 'briefing' | 'dashboard';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('auth');
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [activeTab, setActiveTab] = useState('architecture');

  const handleLogin = () => {
    setAppState('welcome');
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      setAppState('auth');
      setIsLoggingOut(false);
    }, 1500);
  };
  
  const handleStartWelcome = () => {
    setAppState('briefing');
  };
  
  const handleStartBriefing = () => {
    setAppState('dashboard');
  };

  const tabs = [
    { id: 'architecture', label: 'Architecture', icon: ServerIcon },
    { id: 'defense', label: 'Defense Report', icon: ShieldIcon },
    { id: 'osint', label: 'OSINT', icon: IntelIcon },
    { id: 'forensics', label: 'Forensics', icon: InvestigateIcon },
    { id: 'terminal', label: 'C2 Terminal', icon: TerminalIcon },
  ];

  const renderContent = () => {
    switch (appState) {
      case 'auth':
        return <AuthPage onAuthSuccess={handleLogin} />;
      case 'welcome':
        return <WelcomePage onStart={handleStartWelcome} />;
      case 'briefing':
        return <ThreatBriefingPage onStart={handleStartBriefing} />;
      case 'dashboard':
        return (
          <>
            <Header onLogout={handleLogout} isLoggingOut={isLoggingOut} />
            <main className="container mx-auto px-4 md:px-8 py-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-white">Project Chimera Analysis</h1>
                  <p className="text-gray-400 mt-1">Live Malware Simulation & Defense Analysis Dashboard</p>
                </div>
                <DifficultySelector selectedDifficulty={difficulty} onDifficultyChange={setDifficulty} />
              </div>
              <div className="mb-6">
                <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />
              </div>

              <div className="animate-fade-in">
                {activeTab === 'architecture' && <ArchitecturalDiagram />}
                {activeTab === 'defense' && <DefenseReport difficulty={difficulty} />}
                {activeTab === 'osint' && <OsintDashboard difficulty={difficulty} />}
                {activeTab === 'forensics' && <ForensicDashboard difficulty={difficulty} />}
                {activeTab === 'terminal' && <SimulatedTerminal difficulty={difficulty} />}
              </div>
              <Sources />
            </main>
          </>
        );
      default:
        return null;
    }
  };

  return <div className="bg-gray-900 text-gray-200 min-h-screen font-sans">{renderContent()}</div>;
};

export default App;
