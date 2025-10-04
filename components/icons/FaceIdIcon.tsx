import React from 'react';

const FaceIdIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    {/* Frame */}
    <path d="M4 8V6a2 2 0 0 1 2-2h2" />
    <path d="M4 16v2a2 2 0 0 0 2 2h2" />
    <path d="M16 4h2a2 2 0 0 1 2 2v2" />
    <path d="M16 20h2a2 2 0 0 0 2-2v-2" />

    {/* Facial features */}
    <path d="M9 10h.01" />
    <path d="M15 10h.01" />
    <path d="M10 14c.5-1 1.5-1 2 0" />
    <path d="M14 14c-.5-1-1.5-1-2 0" />

    {/* Animated scanning line */}
    <line x1="7" x2="17" y1="12" y2="12" strokeWidth="2">
        <animate 
            attributeName="y1" 
            values="8;16;8" 
            dur="2.5s" 
            repeatCount="indefinite"
        />
        <animate 
            attributeName="y2" 
            values="8;16;8" 
            dur="2.5s" 
            repeatCount="indefinite"
        />
    </line>
  </svg>
);

export default FaceIdIcon;