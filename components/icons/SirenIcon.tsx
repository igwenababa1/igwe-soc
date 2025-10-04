import React from 'react';

const SirenIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22c-5 0-8-3-8-8s3-8 8-8 8 3 8 8-3 8-8 8z"></path>
    <path d="M12 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1z"></path>
    <path d="M19.07 4.93a1 1 0 00-1.41 0l-.71.71a1 1 0 001.41 1.41l.71-.71a1 1 0 000-1.41z"></path>
    <path d="M4.93 19.07a1 1 0 001.41 0l.71-.71a1 1 0 00-1.41-1.41l-.71.71a1 1 0 000 1.41z"></path>
    <path d="M22 12a1 1 0 00-1-1h-1a1 1 0 000 2h1a1 1 0 001-1z"></path>
    <path d="M3 12a1 1 0 00-1-1H1a1 1 0 000 2h1a1 1 0 001-1z"></path>
    <path d="M4.93 4.93a1 1 0 000 1.41l.71.71a1 1 0 001.41-1.41l-.71-.71a1 1 0 00-1.41 0z"></path>
    <path d="M19.07 19.07a1 1 0 000-1.41l-.71-.71a1 1 0 00-1.41 1.41l.71.71a1 1 0 001.41 0z"></path>
  </svg>
);

export default SirenIcon;