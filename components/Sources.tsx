
import React from 'react';

const sources = [
  'researchgate.net', 'medium.com', 'kaspersky.com', 'checkpoint.com', 
  'hackthebox.com', 'rapid7.com', 'breachsense.com', 'outflank.nl', 
  'varonis.com', 'scispace.com', 'techscience.com', 'vmray.com', 
  'veriti.ai', 'group-ib.com', 'picussecurity.com', 'mcafee.com', 
  'searchinform.com', 'gitlab.io', 'sherlockedsecurity.com'
];

const searchSuggestions = [
    'ethical simulation of zero-click exploits for cybersecurity defense',
    'simulating memory-only payloads for red team exercises',
    'using DNS-over-HTTPS for C2 simulation benign examples',
    'creating intentionally vulnerable services for exploit demonstration',
    'public data scraping for threat intelligence simulation python',
    'how to write a cybersecurity defense report for simulated malware',
    'indicators of compromise for fileless malware',
    'architectural diagrams for cybersecurity projects',
    'sandbox evasion techniques for security research',
    'target verification methods in ethical hacking simulations'
];

const Sources: React.FC = () => {
  return (
    <footer className="mt-12 text-sm text-gray-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-700 pt-8">
        <div>
          <h3 className="font-semibold text-gray-400 mb-3">Google Search Suggestions</h3>
          <ul className="space-y-1">
            {searchSuggestions.map((suggestion, index) => (
              <li key={index} className="italic">"{suggestion}"</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-gray-400 mb-3">Sources</h3>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {sources.map((source, index) => (
              <span key={index} className="bg-gray-700/50 px-2 py-1 rounded text-xs">{source}</span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-8 text-center text-xs">
        This document is intended for educational and defensive purposes only. Functional code for the described modules is not provided.
      </p>
    </footer>
  );
};

export default Sources;
