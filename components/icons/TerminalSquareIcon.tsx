import React from 'react';

const TerminalSquareIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <polyline points="7 8 12 13 7 18"></polyline>
    <line x1="13" y1="16" x2="17" y2="16"></line>
  </svg>
);

export default TerminalSquareIcon;