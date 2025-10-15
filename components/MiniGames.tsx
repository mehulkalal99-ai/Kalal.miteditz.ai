import React, { useState, useEffect, useCallback } from 'react';
import { generateTriviaQuestion } from '../services/geminiService';
import { Sport, Category, TriviaQuestion, UserProfile, LeaderboardEntry } from '../types';
import { SPORTS } from '../constants';
import LoadingSpinner from './LoadingSpinner';

interface MiniGamesProps {
  selectedSport: Sport;
  user: UserProfile | null;
}

const MiniGames: React.FC<MiniGamesProps> = ({ selectedSport, user }) => {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'loading'>('start');
  const [question, setQuestion] = useState<TriviaQuestion | null>(null);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedSportName = SPORTS.find(s => s.id === selectedSport)?.name || 'Sports';

  const fetchQuestion = useCallback(async () => {
    setGameState('loading');
    setError(null);
    setSelectedAnswer(null);
    setIsAnswered(false);
    try {
      const trivia = await generateTriviaQuestion(selectedSportName);
      // Shuffle options for variety
      trivia.options.sort(() => Math.random() - 0.5);
      setQuestion(trivia);
      setGameState('playing');
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'Could not fetch a question.');
      setGameState('start'); // Revert to start screen on error
    }
  }, [selectedSportName]);

  const handleAnswer = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);
    if (option === question?.answer) {
      setScore(prev => prev + 10);
    }
  };

  const handleNextQuestion = () => {
    fetchQuestion();
  };

  const handleEndGame = () => {
    if (user) {
      // Save score to leaderboard
      const leaderboard: LeaderboardEntry[] = JSON.parse(localStorage.getItem('sportsverse_leaderboard') || '[]');
      const userIndex = leaderboard.findIndex(entry => entry.email === user.email);

      if (userIndex > -1) {
        // Update score if new one is higher
        if (score > leaderboard[userIndex].score) {
          leaderboard[userIndex].score = score;
        }
      } else {
        leaderboard.push({ name: user.name, picture: user.picture, score, email: user.email });
      }
      localStorage.setItem('sportsverse_leaderboard', JSON.stringify(leaderboard));
    }
    // Reset game state
    setScore(0);
    setGameState('start');
  };

  if (gameState === 'loading') {
    return <LoadingSpinner title="Generating Trivia..." category={Category.MiniGames} sport={selectedSport} />;
  }

  if (gameState === 'start') {
    return (
      <div className="max-w-2xl mx-auto text-center animate-fade-in">
        <h2 className="text-3xl font-bold mb-2">Sports Trivia Challenge</h2>
        <p className="text-lg text-brand-secondary mb-8">Test your {selectedSportName} knowledge!</p>
        <button onClick={() => fetchQuestion()} className="bg-brand-primary text-white font-bold py-4 px-8 text-xl rounded-lg hover:bg-opacity-90 transition-transform transform hover:scale-105">
          Start Game
        </button>
        {error && <p role="alert" className="text-brand-primary mt-4">{error}</p>}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{selectedSportName} Trivia</h2>
        <div className="text-xl font-bold bg-brand-surface px-4 py-2 rounded-lg">Score: <span className="text-brand-primary">{score}</span></div>
      </div>

      {question && (
        <div className="bg-brand-surface p-8 rounded-xl shadow-lg">
          <p className="text-xl font-semibold mb-6 text-center">{question.question}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {question.options.map((option, index) => {
              const isCorrect = option === question.answer;
              const buttonClass = isAnswered
                ? (isCorrect ? 'bg-brand-success/80 border-brand-success' : (selectedAnswer === option ? 'bg-brand-danger/80 border-brand-danger' : 'bg-brand-bg border-brand-secondary'))
                : 'bg-brand-bg border-brand-secondary hover:bg-brand-secondary/30';
              
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={isAnswered}
                  className={`w-full p-4 rounded-lg border-2 text-left font-semibold transition-all duration-300 ${buttonClass} disabled:cursor-not-allowed`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {isAnswered && (
             <div className="mt-6 text-center">
                 <p className={`text-lg font-bold ${selectedAnswer === question.answer ? 'text-brand-success' : 'text-brand-danger'}`}>
                     {selectedAnswer === question.answer ? 'Correct!' : `Incorrect! The answer was: ${question.answer}`}
                 </p>
                <div className="flex justify-center gap-4 mt-4">
                     <button onClick={handleEndGame} className="bg-brand-secondary text-white font-bold py-2 px-6 rounded-lg hover:bg-opacity-90 transition-transform transform hover:scale-105">
                         End Game
                     </button>
                    <button onClick={handleNextQuestion} className="bg-brand-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-opacity-90 transition-transform transform hover:scale-105">
                        Next Question
                    </button>
                </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MiniGames;