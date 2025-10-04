
import React from 'react';
import { osintSimulationData, socSimulationData } from '../constants';
import type { Difficulty, OsintData, SocAlert, OsintDataItem } from '../types';
import Card from './Card';
import { GlobeIcon, SirenIcon } from './icons';

interface OsintDashboardProps {
  difficulty: Difficulty;
}

const getSeverityClass = (severity: SocAlert['severity']) => {
  switch (severity) {
    case 'High':
    case 'Critical':
      return 'bg-red-500/20 text-red-400 border-red-500';
    case 'Medium':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500';
    default:
      return 'bg-blue-500/20 text-blue-400 border-blue-500';
  }
};

const OsintDashboard: React.FC<OsintDashboardProps> = ({ difficulty }) => {
  const osintData = osintSimulationData[difficulty];
  const socData = socSimulationData[difficulty];

  const renderOsintItem = (title: string, data: OsintDataItem) => (
    <Card>
      <h4 className="font-bold text-lg text-cyan-300 mb-3">{title}</h4>
      <div className="space-y-2 text-sm">
        {Object.entries(data).map(([key, value]) => {
          // FIX: Add explicit type check to ensure `value` is a string and handle potential `unknown` type from Object.entries with certain tsconfigs.
          if (value && typeof value === 'string') {
            return (
              <div key={key} className="grid grid-cols-3 gap-2">
                <span className="text-gray-400 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                <span className="col-span-2 text-gray-200 font-mono">{value}</span>
              </div>
            );
          }
          return null;
        })}
      </div>
    </Card>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <SirenIcon className="w-8 h-8 text-red-400" />
            <h3 className="text-2xl font-bold text-white">SOC Alerts</h3>
          </div>
          <div className="space-y-4">
            {socData.alerts.map(alert => (
              <div key={alert.id} className={`border-l-4 p-4 rounded-r-lg ${getSeverityClass(alert.severity)}`}>
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-lg">{alert.title}</h4>
                  <span className="text-xs font-mono text-gray-400">{alert.timestamp}</span>
                </div>
                <p className="text-sm mt-1">{alert.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-3">SIEM Logs</h3>
              <pre className="bg-black/50 p-4 rounded-lg text-xs text-gray-300 overflow-x-auto">
                {socData.siemLogs.join('\n')}
              </pre>
            </div>
             <div>
              <h3 className="text-xl font-bold text-white mb-3">Wazuh Events</h3>
              <pre className="bg-black/50 p-4 rounded-lg text-xs text-gray-300 overflow-x-auto">
                 {socData.wazuhEvents.join('\n')}
              </pre>
            </div>
        </div>

      </div>

      <div className="lg:col-span-1 space-y-6">
        <div className="flex items-center gap-3">
          <GlobeIcon className="w-8 h-8 text-cyan-400" />
          <h3 className="text-2xl font-bold text-white">Threat Intelligence</h3>
        </div>
        {renderOsintItem("IP Intelligence", osintData.ip)}
        {renderOsintItem("Domain Intelligence", osintData.domain)}
        {renderOsintItem("Hash Intelligence", osintData.hash)}
      </div>
    </div>
  );
};

export default OsintDashboard;
