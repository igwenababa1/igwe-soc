
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  const cardClasses = `
    bg-gray-800/50 border border-gray-700 rounded-lg shadow-lg p-6
    ${onClick ? 'cursor-pointer hover:border-cyan-400 hover:bg-gray-800 transition-all duration-200' : ''}
    ${className}
  `;

  return (
    <div className={cardClasses} onClick={onClick}>
      {children}
    </div>
  );
};

export default Card;
