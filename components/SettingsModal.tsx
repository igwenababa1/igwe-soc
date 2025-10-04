
import React, { useState } from 'react';
import { AvatarIcon1, AvatarIcon2, AvatarIcon3, FaceIdIcon } from './icons';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const avatars = [
  { id: 1, icon: AvatarIcon1 },
  { id: 2, icon: AvatarIcon2 },
  { id: 3, icon: AvatarIcon3 },
];

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [selectedAvatar, setSelectedAvatar] = useState(1);
  const [isBiometricsEnabled, setIsBiometricsEnabled] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="bg-gray-800 rounded-lg shadow-2xl w-full max-w-md border border-gray-700 p-8" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-6 text-white">Settings</h2>

        <div className="space-y-6">
          {/* Avatar Selection */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300 mb-3">Analyst Avatar</h3>
            <div className="flex items-center gap-4">
              {avatars.map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setSelectedAvatar(id)}
                  className={`w-16 h-16 rounded-full p-2 transition-all duration-200 ${
                    selectedAvatar === id
                      ? 'bg-cyan-500/20 ring-2 ring-cyan-400'
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  <Icon className="w-full h-full text-gray-300" />
                </button>
              ))}
            </div>
          </div>

          {/* Biometric Authentication */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300 mb-3">Security</h3>
            <div
              onClick={() => setIsBiometricsEnabled(!isBiometricsEnabled)}
              className="flex items-center justify-between bg-gray-700/50 p-4 rounded-lg cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <FaceIdIcon className="w-6 h-6 text-gray-400" />
                <span className="font-medium text-gray-200">Enable Biometric Login</span>
              </div>
              <div className={`w-12 h-6 rounded-full p-1 flex items-center transition-colors ${isBiometricsEnabled ? 'bg-cyan-500' : 'bg-gray-600'}`}>
                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isBiometricsEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-md bg-gray-600 hover:bg-gray-500 text-white font-semibold transition-colors">
            Cancel
          </button>
          <button onClick={onClose} className="px-4 py-2 rounded-md bg-cyan-600 hover:bg-cyan-500 text-white font-semibold transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
