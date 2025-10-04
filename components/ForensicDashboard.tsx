
import React from 'react';
import { forensicSimulationData } from '../constants';
import type { Difficulty } from '../types';
import Card from './Card';
import { BugIcon, TimelineIcon, MemoryChipIcon, GlobeIcon } from './icons';

interface ForensicDashboardProps {
  difficulty: Difficulty;
}

const getSeverityClass = (severity: string) => {
  switch (severity) {
    case 'CRITICAL': return 'text-red-400 border-red-500';
    case 'High': return 'text-orange-400 border-orange-500';
    default: return 'text-yellow-400 border-yellow-500';
  }
};

const ForensicDashboard: React.FC<ForensicDashboardProps> = ({ difficulty }) => {
  const data = forensicSimulationData[difficulty];

  return (
    <div className="space-y-8">
      {/* Vulnerability Details */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <BugIcon className="w-7 h-7 text-cyan-400" />
          <h3 className="text-2xl font-bold text-white">Vulnerability Analysis</h3>
        </div>
        <div className={`border-l-4 p-4 rounded-r-md ${getSeverityClass(data.vulnerability.severity)} bg-gray-900/50`}>
          <div className="flex justify-between items-center">
            <h4 className="font-bold text-lg">{data.vulnerability.cveId}: {data.vulnerability.target}</h4>
            <span className="font-mono text-sm">CVSS: {data.vulnerability.cvssScore} ({data.vulnerability.severity})</span>
          </div>
          <p className="mt-2 text-sm text-gray-300">{data.vulnerability.description}</p>
          <p className="mt-3 text-sm"><strong className="text-cyan-300">Recommendation:</strong> {data.vulnerability.recommendation}</p>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Attack Timeline */}
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <TimelineIcon className="w-7 h-7 text-cyan-400" />
            <h3 className="text-2xl font-bold text-white">Attack Timeline</h3>
          </div>
          <div className="space-y-4">
            {data.timeline.map((event, index) => (
              <div key={index} className="flex gap-4">
                <div className="text-right w-24 flex-shrink-0">
                  <p className="text-sm font-mono text-gray-400">{event.timestamp}</p>
                  <p className="text-xs text-cyan-400">{event.tactic}</p>
                </div>
                <div className="border-l border-gray-600 pl-4 relative">
                   <div className="absolute -left-1.5 top-1 w-3 h-3 bg-gray-700 border-2 border-cyan-400 rounded-full"></div>
                   <p className="text-sm text-gray-200">{event.description} <span className="text-gray-500">({event.technique})</span></p>
                   <p className="text-xs text-gray-400 mt-1">Log Correlation: <span className="italic">{event.logCorrelation}</span></p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Memory & Intel */}
        <div className="space-y-8">
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <MemoryChipIcon className="w-7 h-7 text-cyan-400" />
              <h3 className="text-xl font-bold text-white">Memory Forensics</h3>
            </div>
            {data.memory.map((mem, index) => (
              <div key={index}>
                <p className="text-sm text-gray-300 mb-2">{mem.description}</p>
                <pre className="bg-black/50 p-3 rounded-lg text-xs text-green-400 font-mono overflow-x-auto">
                  <span className="text-gray-500">$ {mem.command}</span><br/>
                  {mem.output.join('\n')}
                </pre>
              </div>
            ))}
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-4">
              <GlobeIcon className="w-7 h-7 text-cyan-400" />
              <h3 className="text-xl font-bold text-white">Threat Intel</h3>
            </div>
            {data.threatIntel.map((intel, index) => (
               <div key={index} className="text-sm">
                 <p><strong className="text-gray-400 w-24 inline-block">Indicator:</strong> <span className="font-mono">{intel.indicator}</span> ({intel.indicatorType})</p>
                 <p><strong className="text-gray-400 w-24 inline-block">Reputation:</strong> <span className="font-bold">{intel.reputation}</span></p>
                 <p><strong className="text-gray-400 w-24 inline-block">Actor:</strong> {intel.threatActor}</p>
               </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ForensicDashboard;
