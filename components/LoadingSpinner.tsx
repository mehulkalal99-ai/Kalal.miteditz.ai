import React, { useState, useEffect, useMemo } from 'react';
import { Sport, Category } from '../types';
import { FEATURE_LOADING_MESSAGES } from '../constants';

interface LoadingSpinnerProps {
    title: string;
    category: Category;
    sport: Sport;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ title, category, sport }) => {
  const messages = useMemo(() => {
    const categoryMessages = FEATURE_LOADING_MESSAGES[category];
    if (!categoryMessages) return ["Loading..."];

    const sportSpecificMessages = categoryMessages[sport] || [];
    const defaultMessages = categoryMessages.default || [];
    
    // Combine and shuffle for variety on each load
    const combined = [...defaultMessages, ...sportSpecificMessages];
    return combined.sort(() => 0.5 - Math.random());
  }, [category, sport]);

  const [message, setMessage] = useState(messages[0]);

  useEffect(() => {
    // Start with the first message of the new shuffled list
    setMessage(messages[0] || "Loading...");
    
    const intervalId = setInterval(() => {
      setMessage(prevMessage => {
        const currentIndex = messages.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % messages.length;
        return messages[nextIndex];
      });
    }, 2500);

    return () => clearInterval(intervalId);
  }, [messages]);


  return (
    <div className="flex flex-col items-center justify-center p-8 min-h-[300px] text-center animate-fade-in">
      <svg className="w-16 h-16 text-brand-primary animate-spin-slow" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <h3 className="mt-6 text-xl font-semibold text-brand-text">{title}</h3>
      <p className="text-brand-secondary mt-2 transition-opacity duration-500">{message}</p>
    </div>
  );
};

export default LoadingSpinner;