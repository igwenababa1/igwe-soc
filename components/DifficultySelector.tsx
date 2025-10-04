
import React from 'react';
import type { Difficulty } from '../types';

interface DifficultySelectorProps {
  selectedDifficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
}

const difficulties: { id: Difficulty; label: string; color: string }[] = [
  { id: 'easy', label: 'Easy', color: 'bg-green-600 hover:bg-green-500' },
  { id: 'medium', label: 'Medium', color: 'bg-yellow-600 hover:bg-yellow-500' },
  { id: 'hard', label: 'Hard', color: 'bg-red-600 hover:bg-red-500' },
];

const DifficultySelector: React.FC<DifficultySelectorProps> = ({ selectedDifficulty, onDifficultyChange }) => {
  return (
    <div className="flex items-center bg-gray-800 rounded-full p-1 border border-gray-700">
      {difficulties.map(({ id, label, color }) => (
        <button
          key={id}
          onClick={() => onDifficultyChange(id)}
          className={`
            px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-200
            ${selectedDifficulty === id ? `${color} text-white shadow-md` : 'text-gray-400 hover:bg-gray-700'}
          `}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default DifficultySelector;
