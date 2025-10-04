
import React, { useState } from 'react';
import { chimeraComponents } from '../constants';
import type { ChimeraComponent } from '../types';
import Card from './Card';
import { ChevronRightIcon } from './icons';

const ComponentDetailView: React.FC<{ component: ChimeraComponent }> = ({ component }) => (
  <Card className="animate-fade-in">
    <div className="flex items-center gap-4 mb-4">
      <div className="w-12 h-12 text-cyan-400"><component.icon /></div>
      <h2 className="text-2xl font-bold text-white">{component.title}</h2>
    </div>
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold text-cyan-400 mb-1">Description</h3>
        <p className="text-gray-300">{component.description}</p>
      </div>
      <div>
        <h3 className="font-semibold text-cyan-400 mb-1">Simulated Action</h3>
        <p className="text-gray-300 font-mono text-sm bg-gray-900 p-3 rounded-md">{component.simulatedAction}</p>
      </div>
      <div>
        <h3 className="font-semibold text-cyan-400 mb-1">Underlying Principle</h3>
        <p className="text-gray-300">{component.underlyingPrinciple}</p>
      </div>
    </div>
  </Card>
);

const ArchitecturalDiagram: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedComponent = chimeraComponents.find(c => c.id === selectedId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-4">
        <h2 className="text-xl font-bold text-gray-300 border-b border-gray-700 pb-2">Attack Chain Components</h2>
        {chimeraComponents.map((component) => (
          <Card 
            key={component.id} 
            onClick={() => setSelectedId(component.id)}
            className={`flex items-center justify-between !p-4 ${selectedId === component.id ? '!border-cyan-400' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 text-cyan-400 flex-shrink-0"><component.icon /></div>
              <span className="font-semibold">{component.title}</span>
            </div>
            <ChevronRightIcon className="w-6 h-6 text-gray-500" />
          </Card>
        ))}
      </div>
      <div className="lg:col-span-2">
        {selectedComponent ? (
          <ComponentDetailView component={selectedComponent} />
        ) : (
          <Card className="flex items-center justify-center h-full min-h-[300px]">
            <p className="text-gray-400">Select a component to view its details.</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ArchitecturalDiagram;
