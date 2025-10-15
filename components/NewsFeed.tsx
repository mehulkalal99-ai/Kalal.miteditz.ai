
import React, { useState, useCallback, useEffect } from 'react';
import { generateNews } from '../services/geminiService';
import { Sport, Category } from '../types';
import { SPORTS } from '../constants';
import LoadingSpinner from './LoadingSpinner';
import Feedback from './Feedback';

interface NewsFeedProps {
  selectedSport: Sport;
}

const NewsFeed: React.FC<NewsFeedProps> = ({ selectedSport }) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [content, setContent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedSportName = SPORTS.find(s => s.id === selectedSport)?.name || 'Sports';

  const handleFetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setContent(null);

    try {
      const result = await generateNews(selectedSportName);
      setContent(result);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedSportName]);

  // Fetch news as soon as the component loads for the selected sport
  useEffect(() => {
    handleFetch();
  }, [handleFetch]);

  return (
    <div className="max-w-4xl mx-auto animate-fade-in" aria-live="polite" role="region">
      <h2 className="text-3xl text-center font-bold mb-2">News & Live Stats</h2>
      <p className="text-lg text-center text-brand-secondary mb-8">
        The latest headlines and stories from the world of {selectedSportName}.
      </p>

      {isLoading && <LoadingSpinner title="Fetching Latest News..." category={Category.News} sport={selectedSport} />}

      {error && <p role="alert" className="text-brand-primary text-center text-sm animate-fade-in">{error}</p>}
      
      {!isLoading && content && (
        <div className="animate-fade-in">
          <div className="bg-brand-surface p-6 rounded-xl shadow-lg text-left">
             <pre className="text-brand-text whitespace-pre-wrap font-sans">{content}</pre>
          </div>
           <div className="text-center mt-8">
            <button
              onClick={handleFetch}
              className="bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
            >
              Refresh News
            </button>
          </div>
          <Feedback feature={Category.News} identifier={content} />
        </div>
      )}
    </div>
  );
};

export default NewsFeed;
