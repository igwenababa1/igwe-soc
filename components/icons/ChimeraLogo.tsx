import React from 'react';

const ChimeraLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    viewBox="0 0 100 100" 
    xmlns="http://www.w3.org/2000/svg" 
    {...props}
  >
    <defs>
      <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
        <stop offset="0%" style={{ stopColor: 'currentColor', stopOpacity: 0.4 }} />
        <stop offset="100%" style={{ stopColor: 'currentColor', stopOpacity: 0 }} />
      </radialGradient>
    </defs>
    
    {/* Shield Outline */}
    <path 
      d="M 50,5 L 95,25 L 95,60 C 95,85 75,95 50,95 C 25,95 5,85 5,60 L 5,25 Z" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3"
    />
    
    {/* Central Eye/Lens */}
    <circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="50" cy="50" r="5" fill="currentColor" />

    {/* Abstract Chimera/Circuit elements */}
    <path d="M 50,50 m -12,0 a 12,12 0 1,0 24,0" fill="url(#grad1)" />
    <path d="M 50,50 L 25,30" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M 50,50 L 75,30" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M 50,50 L 30,70" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M 50,50 L 70,70" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M 25,30 L 35,20" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 75,30 L 65,20" fill="none" stroke="currentColor" strokeWidth="1.5" />

  </svg>
);

export default ChimeraLogo;