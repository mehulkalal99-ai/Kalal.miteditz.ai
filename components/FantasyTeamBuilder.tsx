
import React, { useState, useCallback } from 'react';
import { generateFantasyTeam } from '../services/geminiService';
import { Sport, Category, FantasyPlayer } from '../types';
import { SPORTS } from '../constants';
import LoadingSpinner from './LoadingSpinner';
import Feedback from './Feedback';

interface FantasyTeamBuilderProps {
  selectedSport: Sport;
}

const FantasyTeamBuilder: React.FC<FantasyTeamBuilderProps> = ({ selectedSport }) => {
  const [constraints, setConstraints] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [team, setTeam] = useState<FantasyPlayer[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedSportName = SPORTS.find(s => s.id === selectedSport)?.name || 'Sports';

  const handleGenerate = useCallback(async (event: React.FormEvent) => {
    event.preventDefault();
    if (!constraints) {
      setError('Please provide some constraints for your team.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setTeam(null);

    try {
      const result = await generateFantasyTeam(selectedSportName, constraints);
      setTeam(result);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [constraints, selectedSportName]);

  const handleReset = () => {
    setTeam(null);
    setError(null);
    setConstraints('');
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in" aria-live="polite" role="region">
      <h2 className="text-3xl text-center font-bold mb-2">AI Fantasy Team Builder</h2>
      <p className="text-lg text-center text-brand-secondary mb-8">
        Your personal AI scout for building a championship {selectedSportName} team.
      </p>

      {isLoading && <LoadingSpinner title="Scouting for Talent..." category={Category.Fantasy} sport={selectedSport} />}
      
      {!isLoading && team && (
        <div className="animate-fade-in">
          <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-center mb-6 text-brand-primary">Your Fantasy Roster</h3>
            <div className="space-y-4">
              {team.map((player, index) => (
                <div key={index} className="bg-brand-bg p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg text-brand-text">{player.name}</span>
                    <span className="text-sm font-semibold bg-brand-primary/20 text-brand-primary px-2 py-1 rounded-full">{player.position}</span>
                  </div>
                  <p className="text-brand-secondary text-sm mt-1">{player.rationale}</p>
                </div>
              ))}
            </div>
          </div>
           <div className="text-center mt-8">
            <button
              onClick={handleReset}
              className="bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
            >
              Build Another Team
            </button>
          </div>
          <Feedback feature={Category.Fantasy} identifier={JSON.stringify(team)} />
        </div>
      )}

      {!isLoading && !team && (
        <div className="bg-brand-surface p-8 rounded-xl shadow-lg animate-fade-in">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label htmlFor="constraints" className="block text-sm font-medium text-brand-secondary mb-2">Team Strategy / Constraints</label>
              <textarea
                id="constraints"
                rows={4}
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
                placeholder={`e.g., "Build a high-offense team with a veteran quarterback" or "A young, fast-paced team with a focus on counter-attacks"`}
                className="w-full bg-brand-bg border border-brand-secondary rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-brand-primary"
              />
            </div>
            {error && <p role="alert" className="text-brand-primary text-sm animate-fade-in">{error}</p>}
            <button type="submit" className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
              Build My Team
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default FantasyTeamBuilder;
