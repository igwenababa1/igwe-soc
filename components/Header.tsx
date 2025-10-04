import React, { useState } from 'react';
import { IgweNaBabaLogo, LogoutIcon, SettingsIcon, SpinnerIcon } from './icons';
import SettingsModal from './SettingsModal';

interface HeaderProps {
  onLogout: () => void;
  isLoggingOut: boolean;
}

const Header: React.FC<HeaderProps> = ({ onLogout, isLoggingOut }) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <>
      <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-700">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 text-cyan-400">
                <IgweNaBabaLogo />
              </div>
              <span className="text-xl font-bold text-gray-200 hidden sm:inline">Igwe-Na-Baba</span>
            </div>
            <div className="flex items-center gap-4">
              {isLoggingOut ? (
                <div className="flex items-center gap-2 text-cyan-400 animate-pulse">
                  <SpinnerIcon className="w-5 h-5" />
                  <span>Logging out...</span>
                </div>
              ) : (
                <>
                  <button 
                    onClick={() => setIsSettingsOpen(true)}
                    className="text-gray-400 hover:text-white transition-colors"
                    aria-label="Settings"
                  >
                    <SettingsIcon className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={onLogout}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                    aria-label="Logout"
                  >
                    <LogoutIcon className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </>
  );
};

export default Header;