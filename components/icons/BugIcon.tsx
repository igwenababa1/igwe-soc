import React from 'react';

const BugIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 20h-4a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4"></path>
    <path d="m18 16 4-4"></path>
    <path d="m18 12 4 4"></path>
    <path d="M12 14a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2Z"></path>
    <path d="M12 8V4"></path>
    <path d="M10 4h4"></path>
    <path d="M12 14v6"></path>
    <path d="M10 20h4"></path>
    <path d="M4 12H2"></path>
    <path d="M8 12H4"></path>
    <path d="M20 12h2"></path>
    <path d="M16 12h4"></path>
  </svg>
);

export default BugIcon;