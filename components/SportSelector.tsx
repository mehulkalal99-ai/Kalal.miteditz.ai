import React from 'react';
import type { Sport } from '../types';
import { SPORTS } from '../constants';

interface SportSelectorProps {
  onSelect: (sport: Sport) => void;
}

const SportSelector: React.FC<SportSelectorProps> = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-6">
      {SPORTS.map((sport, index) => (
        <button
          key={sport.id}
          onClick={() => onSelect(sport.id)}
          className="group flex flex-col items-center justify-center p-4 sm:p-6 bg-brand-surface rounded-lg border-2 border-transparent hover:border-brand-primary hover:bg-opacity-80 transition-all duration-300 transform hover:-translate-y-1 animate-slide-up focus:outline-none focus-visible:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="text-brand-secondary group-hover:text-brand-primary transition-colors duration-300">
            {sport.icon}
          </div>
          <span className="mt-4 font-semibold text-brand-text text-center">{sport.name}</span>
        </button>
      ))}
    </div>
  );
};

export default SportSelector;