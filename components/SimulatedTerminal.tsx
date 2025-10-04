
import React, { useState, useRef, useEffect } from 'react';
import { terminalCommands } from '../constants';
import type { Difficulty } from '../types';
import { TerminalSquareIcon } from './icons';
import Card from './Card';

interface SimulatedTerminalProps {
  difficulty: Difficulty;
}

const SimulatedTerminal: React.FC<SimulatedTerminalProps> = ({ difficulty }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['Welcome to the Chimera C2 simulation. Type `help` for a list of commands.']);
  const endOfHistoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfHistoryRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input) return;

    const command = input.trim().toLowerCase();
    const args = command.split(' ').slice(1);
    const cmdKey = command.split(' ')[0];
    
    let newHistory = [...history, `$ ${input}`];

    if (cmdKey in terminalCommands) {
      const cmd = terminalCommands[cmdKey];
      if (typeof cmd.output === 'function') {
        const output = cmd.output(args);
        newHistory = [...newHistory, ...Array.isArray(output) ? output : [output]];
      } else {
        newHistory = [...newHistory, ...cmd.output];
      }
    } else if (command === 'clear') {
      newHistory = [];
    } else {
      newHistory.push(`-bash: ${command}: command not found`);
    }

    setHistory(newHistory);
    setInput('');
  };

  return (
    <Card className="!p-0 overflow-hidden">
      <div className="bg-gray-900/50 p-4 border-b border-gray-700 flex items-center gap-2">
        <TerminalSquareIcon className="w-5 h-5 text-cyan-400" />
        <h2 className="text-lg font-bold text-white">Simulated C2 Terminal ({difficulty})</h2>
      </div>
      <div className="p-4 h-96 overflow-y-auto bg-black font-mono text-sm text-green-400" onClick={() => document.getElementById('terminal-input')?.focus()}>
        {history.map((line, index) => (
          <div key={index} dangerouslySetInnerHTML={{ __html: line.replace(/ /g, '&nbsp;') }} className={line.startsWith('$') ? 'text-white' : ''}></div>
        ))}
        <div ref={endOfHistoryRef} />
      </div>
      <form onSubmit={handleFormSubmit} className="border-t border-gray-700">
        <div className="flex items-center bg-black p-2">
          <span className="text-green-400 font-bold mr-2">$</span>
          <input
            id="terminal-input"
            type="text"
            value={input}
            onChange={handleInputChange}
            className="bg-transparent w-full focus:outline-none text-white font-mono text-sm"
            placeholder="Enter command..."
            autoFocus
          />
        </div>
      </form>
    </Card>
  );
};

export default SimulatedTerminal;
