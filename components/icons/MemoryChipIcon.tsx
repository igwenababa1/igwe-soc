import React from 'react';

const MemoryChipIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="2" ry="2"></rect>
    <path d="M6 18h12"></path>
    <path d="M12 12h.01"></path>
    <path d="M10 9h.01"></path>
    <path d="M14 9h.01"></path>
    <path d="M10 15h.01"></path>
    <path d="M14 15h.01"></path>
    <path d="M18 12h.01"></path>
    <path d="M6 12h.01"></path>
    <path d="M6 9h.01"></path>
    <path d="M18 9h.01"></path>
    <path d="M6 15h.01"></path>
    <path d="M18 15h.01"></path>
  </svg>
);

export default MemoryChipIcon;