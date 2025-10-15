
// Implemented the full content of ComparisonResult.tsx to display player analysis.
import React from 'react';
import { PlayerProfile, Category } from '../types';
import Feedback from './Feedback';

interface ComparisonResultProps {
  result: {
    playerOne: PlayerProfile;
    playerTwo: PlayerProfile;
    verdict: string;
  };
  onReset: () => void;
}

const StatCard: React.FC<{ player: PlayerProfile }> = ({ player }) => (
  <div className="bg-brand-bg p-6 rounded-xl flex-1">
    <h3 className="text-2xl font-bold text-brand-yellow truncate">{player.name}</h3>
    <p className="text-brand-secondary mb-4">{player.team} | {player.position}</p>
    
    <div className="space-y-2 mb-4">
        {Object.entries(player.stats).map(([stat, value]) => (
            <div key={stat} className="flex justify-between items-baseline">
                <span className="text-sm font-medium text-brand-secondary/90">{stat}</span>
                <span className="font-bold text-lg text-brand-text">{String(value)}</span>
            </div>
        ))}
    </div>
    
    <h4 className="font-semibold text-brand-text border-b border-brand-secondary/30 pb-1 mb-2">Analysis</h4>
    <p className="text-sm text-brand-text/80">{player.analysis}</p>
  </div>
);


const ComparisonResult: React.FC<ComparisonResultProps> = ({ result, onReset }) => {
  return (
    <div className="animate-fade-in">
        <h2 className="text-3xl text-center font-bold mb-8">Head-to-Head Analysis</h2>

        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch">
            <StatCard player={result.playerOne} />
            <div className="flex items-center justify-center text-4xl font-extrabold text-brand-secondary my-4 md:my-0">VS</div>
            <StatCard player={result.playerTwo} />
        </div>

        <div className="mt-8 bg-brand-surface p-6 rounded-xl">
            <h3 className="text-2xl font-bold text-center mb-4 text-brand-primary">The Final Verdict</h3>
            <p className="text-lg text-brand-text text-center leading-relaxed">{result.verdict}</p>
        </div>

        <div className="text-center mt-8">
            <button
                onClick={onReset}
                className="bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 mx-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
                Compare Other Players
            </button>
        </div>
        <Feedback feature={Category.Analyzer} identifier={result.verdict} />
    </div>
  );
};

export default ComparisonResult;
