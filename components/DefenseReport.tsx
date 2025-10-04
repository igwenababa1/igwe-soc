
import React from 'react';
import { behavioralIoCs, networkIoCs, hostIoCs, mitigationStrategies } from '../constants';
import type { Difficulty, DefenseCategory } from '../types';
import Card from './Card';
import { LinkIcon } from './icons';

interface DefenseReportProps {
  difficulty: Difficulty;
}

const IoCCategory: React.FC<{ category: DefenseCategory; difficulty: Difficulty }> = ({ category, difficulty }) => (
  <div className="mb-8">
    <div className="flex items-center gap-3 mb-4">
      <category.icon className="w-8 h-8 text-cyan-400" />
      <h3 className="text-2xl font-bold text-white">{category.title}</h3>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {category.items.map((item, index) => {
        const content = item.content[difficulty];
        return (
          <Card key={index}>
            <h4 className="font-bold text-lg text-cyan-300 mb-2">{item.title}</h4>
            <p className="text-sm text-gray-300 mb-3 italic">"{content.tooltip}"</p>
            <p className="text-sm text-gray-400 mb-3"><strong className="text-gray-200">Description:</strong> {content.description}</p>
            <p className="text-sm text-gray-400"><strong className="text-gray-200">Analysis:</strong> {content.analysis}</p>
            <div className="mt-4 border-t border-gray-700 pt-3">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <LinkIcon className="w-4 h-4" />
                <span>Related Components: {item.relatedComponents.join(', ')}</span>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  </div>
);

const DefenseReport: React.FC<DefenseReportProps> = ({ difficulty }) => {
  return (
    <div>
      <IoCCategory category={behavioralIoCs} difficulty={difficulty} />
      <IoCCategory category={networkIoCs} difficulty={difficulty} />
      <IoCCategory category={hostIoCs} difficulty={difficulty} />

      <div>
        <h3 className="text-2xl font-bold text-white mb-4">Mitigation Strategies</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mitigationStrategies.map((strategy, index) => (
            <Card key={index}>
              <h4 className="font-bold text-lg text-cyan-300 mb-2">{strategy.title}</h4>
              <p className="text-sm text-gray-300">{strategy.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DefenseReport;
