import React, { useState, useEffect } from 'react';

interface WelcomePageProps {
  onStart: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onStart }) => {
  const [animationFinished, setAnimationFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationFinished(true);
    }, 5000); // This duration must match the animation time in index.html

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center">
      <div className="w-full h-64 flex flex-col items-center justify-center">
        {!animationFinished ? (
          <div className="animate-fade-in">
            <div className="text-3xl text-gray-400 mb-8">Welcome</div>
            <h1 
              className="text-7xl lg:text-8xl font-bold text-cyan-400 tracking-wider animate-text-pop"
              style={{ textTransform: 'uppercase' }}
            >
              Security Analyst
            </h1>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto animate-fade-in">
            <h1 className="text-4xl font-bold text-red-400 mb-4">URGENT: THREAT BRIEFING</h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Your mission is to analyze the malware, understand its components, identify indicators of compromise, and formulate a defense strategy. The simulation is now live.
            </p>
            <button
              onClick={onStart}
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105"
            >
              Begin Simulation
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WelcomePage;