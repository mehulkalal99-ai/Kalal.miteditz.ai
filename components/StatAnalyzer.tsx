// Implemented the full content of StatAnalyzer.tsx to provide the player comparison feature.
import React, { useState, useCallback } from 'react';
import { analyzePlayers } from '../services/geminiService';
import { Sport, Category, PlayerProfile } from '../types';
import { SPORTS } from '../constants';
import LoadingSpinner from './LoadingSpinner';
import ComparisonResult from './ComparisonResult';

interface StatAnalyzerProps {
  selectedSport: Sport;
}

const StatAnalyzer: React.FC<StatAnalyzerProps> = ({ selectedSport }) => {
  const [playerOne, setPlayerOne] = useState<string>('');
  const [playerTwo, setPlayerTwo] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<{ playerOne: PlayerProfile, playerTwo: PlayerProfile, verdict: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedSportName = SPORTS.find(s => s.id === selectedSport)?.name || 'Sports';

  const handleAnalyze = useCallback(async (event: React.FormEvent) => {
    event.preventDefault();
    if (!playerOne || !playerTwo) {
      setError('Please enter two players to compare.');
      return;
    }
    if (playerOne.toLowerCase() === playerTwo.toLowerCase()) {
      setError('Please enter two different players.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const analysisResult = await analyzePlayers(playerOne, playerTwo, selectedSportName);
      setResult(analysisResult);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  }, [playerOne, playerTwo, selectedSportName]);

  const handleReset = () => {
    setResult(null);
    setError(null);
    setPlayerOne('');
    setPlayerTwo('');
  };
  
  const promptSuggestions = [
      {p1: "Lionel Messi", p2: "Cristiano Ronaldo"},
      {p1: "LeBron James", p2: "Michael Jordan"},
      {p1: "Roger Federer", p2: "Rafael Nadal"},
  ]

  return (
    <div className="max-w-6xl mx-auto animate-fade-in" aria-live="polite" role="region">
      {isLoading && <LoadingSpinner title="Analyzing Players..." category={Category.Analyzer} sport={selectedSport} />}

      {result && !isLoading && (
        <ComparisonResult result={result} onReset={handleReset} />
      )}

      {!result && !isLoading && (
         <>
          <h2 className="text-3xl text-center font-bold mb-2">AI Stat Analyzer</h2>
          <p className="text-lg text-center text-brand-secondary mb-8">
            Who's the GOAT? Settle the debate once and for all.
          </p>
          <div className="bg-brand-surface p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
            <form onSubmit={handleAnalyze} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="playerOne" className="block text-sm font-medium text-brand-secondary mb-2">Player 1</label>
                  <input
                    id="playerOne"
                    type="text"
                    value={playerOne}
                    onChange={(e) => setPlayerOne(e.target.value)}
                    placeholder="e.g., Lionel Messi"
                    className="w-full bg-brand-bg border border-brand-secondary rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    aria-required="true"
                  />
                </div>
                <div>
                  <label htmlFor="playerTwo" className="block text-sm font-medium text-brand-secondary mb-2">Player 2</label>
                  <input
                    id="playerTwo"
                    type="text"
                    value={playerTwo}
                    onChange={(e) => setPlayerTwo(e.target.value)}
                    placeholder="e.g., Cristiano Ronaldo"
                    className="w-full bg-brand-bg border border-brand-secondary rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    aria-required="true"
                  />
                </div>
              </div>
               <div className="text-sm text-brand-secondary">
                  Try:
                  {promptSuggestions.map(p => (
                      <button type="button" key={p.p1} onClick={() => { setPlayerOne(p.p1); setPlayerTwo(p.p2); }} className="ml-2 text-brand-primary/80 hover:text-brand-primary underline focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-primary rounded-sm">
                          {p.p1} vs {p.p2}
                      </button>
                  ))}
               </div>

              {error && <p role="alert" className="text-brand-primary text-sm animate-fade-in">{error}</p>}

              <button type="submit" className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
                Analyze
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
};

export default StatAnalyzer;
