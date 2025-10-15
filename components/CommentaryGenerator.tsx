
import React, { useState, useCallback } from 'react';
import { generateCommentary } from '../services/geminiService';
import { Sport, Category, CommentaryStyle } from '../types';
import { SPORTS, COMMENTARY_STYLE_OPTIONS } from '../constants';
import LoadingSpinner from './LoadingSpinner';
import Feedback from './Feedback';

interface CommentaryGeneratorProps {
  selectedSport: Sport;
}

const CommentaryGenerator: React.FC<CommentaryGeneratorProps> = ({ selectedSport }) => {
  const [moment, setMoment] = useState<string>('');
  const [style, setStyle] = useState<CommentaryStyle>(CommentaryStyle.Hype);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [commentary, setCommentary] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedSportName = SPORTS.find(s => s.id === selectedSport)?.name || 'Sports';

  const handleGenerate = useCallback(async (event: React.FormEvent) => {
    event.preventDefault();
    if (!moment) {
      setError('Please describe the moment for the commentary.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setCommentary(null);

    try {
      const result = await generateCommentary(moment, style, selectedSportName);
      setCommentary(result);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [moment, style, selectedSportName]);

  const handleReset = () => {
    setCommentary(null);
    setError(null);
    setMoment('');
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in" aria-live="polite" role="region">
      <h2 className="text-3xl text-center font-bold mb-2">AI Commentary Generator</h2>
      <p className="text-lg text-center text-brand-secondary mb-8">
        Describe any {selectedSportName} moment and hear the call.
      </p>

      {isLoading && <LoadingSpinner title="Stepping into the Booth..." category={Category.Commentary} sport={selectedSport} />}
      
      {!isLoading && commentary && (
        <div className="animate-fade-in">
          <div className="bg-brand-surface p-6 rounded-xl shadow-lg">
             <blockquote className="border-l-4 border-brand-primary pl-4">
                <p className="text-brand-text whitespace-pre-wrap font-sans italic">{commentary}</p>
             </blockquote>
          </div>
           <div className="text-center mt-8">
            <button
              onClick={handleReset}
              className="bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
            >
              Generate Another
            </button>
          </div>
          <Feedback feature={Category.Commentary} identifier={commentary} />
        </div>
      )}

      {!isLoading && !commentary && (
        <div className="bg-brand-surface p-8 rounded-xl shadow-lg animate-fade-in">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label htmlFor="moment" className="block text-sm font-medium text-brand-secondary mb-2">Moment Description</label>
              <textarea
                id="moment"
                rows={3}
                value={moment}
                onChange={(e) => setMoment(e.target.value)}
                placeholder={`e.g., "A last-second, half-court buzzer-beater" or "A stunning comeback from two sets down"`}
                className="w-full bg-brand-bg border border-brand-secondary rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-brand-primary"
              />
            </div>
            <div>
              <label htmlFor="style" className="block text-sm font-medium text-brand-secondary mb-2">Commentary Style</label>
              <select
                id="style"
                value={style}
                onChange={(e) => setStyle(e.target.value as CommentaryStyle)}
                className="w-full bg-brand-bg border border-brand-secondary rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                {COMMENTARY_STYLE_OPTIONS.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            {error && <p role="alert" className="text-brand-primary text-sm animate-fade-in">{error}</p>}
            <button type="submit" className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
              Generate Commentary
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default CommentaryGenerator;
