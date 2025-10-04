
import React from 'react';
import { BugIcon, IntelIcon, ShieldIcon } from './icons';
import Card from './Card';

interface ThreatBriefingPageProps {
  onStart: () => void;
}

const ThreatBriefingPage: React.FC<ThreatBriefingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <Card className="animate-fade-in !p-8">
          <h1 className="text-4xl font-bold text-red-400 mb-4 text-center">THREAT BRIEFING: PROJECT CHIMERA</h1>
          <p className="text-gray-400 mb-8 text-center">High-priority intelligence on a novel zero-click malware strain.</p>
          
          <div className="grid md:grid-cols-3 gap-6 text-left mb-8">
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
              <div className="flex items-center gap-2 text-cyan-400 mb-2">
                <BugIcon className="w-5 h-5"/>
                <h3 className="font-semibold">Threat Vector</h3>
              </div>
              <p className="text-sm text-gray-300">Zero-click RCE via a crafted message to a popular but unpatched enterprise chat client.</p>
            </div>
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
              <div className="flex items-center gap-2 text-cyan-400 mb-2">
                <IntelIcon className="w-5 h-5"/>
                <h3 className="font-semibold">Payload Type</h3>
              </div>
              <p className="text-sm text-gray-300">Fileless, memory-resident payload that uses advanced anti-analysis and stealth techniques.</p>
            </div>
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
              <div className="flex items-center gap-2 text-cyan-400 mb-2">
                <ShieldIcon className="w-5 h-5"/>
                <h3 className="font-semibold">Primary Objective</h3>
              </div>
              <p className="text-sm text-gray-300">Exfiltrate sensitive R&D documents and establish persistent C2 communications.</p>
            </div>
          </div>

          <div className="text-left mb-8">
            <h2 className="text-2xl font-semibold text-white mb-3">Your Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              You are assigned to the primary incident response team. A compromised machine has been isolated in a sandboxed environment. Your access is limited to a simulated forensics toolkit and security dashboards. Your task is to perform a full analysis of the Chimera malware. You will need to:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2 text-gray-300">
              <li>Analyze the malware's architecture and kill chain.</li>
              <li>Identify Indicators of Compromise (IoCs) across network, host, and behavioral data.</li>
              <li>Review forensic artifacts from the infected host.</li>
              <li>Formulate a comprehensive defense and mitigation strategy.</li>
            </ul>
          </div>
          
          <div className="text-center">
            <button
              onClick={onStart}
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105"
            >
              Access Sandboxed Environment
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ThreatBriefingPage;
