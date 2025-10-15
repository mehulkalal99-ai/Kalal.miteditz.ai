import React from 'react';
import { Sport } from '../types';
import { SPORTS } from '../constants';

interface ComingSoonProps {
  categoryName: string;
  selectedSport: Sport;
}

const ComingSoon: React.FC<ComingSoonProps> = ({ categoryName, selectedSport }) => {
  const sport = SPORTS.find(s => s.id === selectedSport);

  return (
    <div className="text-center animate-fade-in p-8 bg-brand-surface rounded-lg">
      <h2 className="text-3xl font-bold text-brand-primary mb-4">{categoryName}</h2>
      <p className="text-lg text-brand-secondary mb-2">
        This feature for <span className="font-semibold text-brand-text">{sport?.name}</span> is coming soon!
      </p>
      <p className="text-brand-text">
        Our team is hard at work building the next generation of AI sports tools. Stay tuned!
      </p>
      <div className="text-6xl mt-6">{sport?.icon}</div>
    </div>
  );
};

export default ComingSoon;
