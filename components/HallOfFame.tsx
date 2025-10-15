
import React, { useState, useCallback } from 'react';
import { generateHallOfFame } from '../services/geminiService';
import { Sport, Category } from '../types';
import { SPORTS } from '../constants';
import LoadingSpinner from './LoadingSpinner';
import Feedback from './Feedback';

interface HallOfFameProps {
  selectedSport: Sport;
}

const HallOfFame: React.FC<HallOfFameProps> = ({ selectedSport }) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [content, setContent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedSportName = SPORTS.find(s => s.id === selectedSport)?.name || 'Sports';

  const handleFetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setContent(null);

    try {
      const result = await generateHallOfFame(selectedSportName);
      setContent(result);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedSportName]);

  return (
    <div className="max-w-4xl mx-auto animate-fade-in" aria-live="polite" role="region">
      <h2 className="text-3xl text-center font-bold mb-2">AI Hall of Fame</h2>
      <p className="text-lg text-center text-brand-secondary mb-8">
        Discover the legends who defined {selectedSportName}.
      </p>
      
      {!isLoading && !content && (
        <div className="text-center">
            <button
              onClick={handleFetch}
              className="bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 mx-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Reveal the Legends
            </button>
        </div>
      )}

      {isLoading && <LoadingSpinner title="Consulting the Archives..." category={Category.HallOfFame} sport={selectedSport} />}

      {error && <p role="alert" className="text-brand-primary text-center text-sm animate-fade-in">{error}</p>}
      
      {!isLoading && content && (
        <div className="animate-fade-in">
          <div className="bg-brand-surface p-6 rounded-xl shadow-lg text-left">
             <pre className="text-brand-text whitespace-pre-wrap font-sans">{content}</pre>
          </div>
           <div className="text-center mt-8">
            <button
              onClick={handleFetch}
              className="bg-brand-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
            >
              Generate Again
            </button>
          </div>
          <Feedback feature={Category.HallOfFame} identifier={content} />
        </div>
      )}
    </div>
  );
};

export default HallOfFame;
