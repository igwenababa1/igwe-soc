import React from 'react';

const IgweNaBabaLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    viewBox="0 0 100 100" 
    xmlns="http://www.w3.org/2000/svg" 
    {...props}
  >
    <defs>
      <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.7" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="1" />
      </linearGradient>
    </defs>
    
    {/* Main Shield Outline */}
    <path 
      d="M 50,5 L 95,25 L 95,65 C 95,90 75,95 50,95 C 25,95 5,90 5,65 L 5,25 Z" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="4"
    />
    
    {/* Interlocking 'Igwe' and 'Baba' shapes */}
    {/* 'Igwe' - Crown/King shape */}
    <path 
      d="M 30 30 L 50 20 L 70 30 L 50 45 Z"
      fill="url(#logo-grad)"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* 'Baba' - Foundation/Father shape */}
    <path 
      d="M 35 75 L 50 50 L 65 75 L 50 85 Z"
      fill="url(#logo-grad)"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export default IgweNaBabaLogo;