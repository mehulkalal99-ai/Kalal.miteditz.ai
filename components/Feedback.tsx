import React, { useState, useEffect } from 'react';
import { Category } from '../types';

interface FeedbackProps {
  feature: Category;
  identifier: string; // A unique identifier for the content being rated
}

const Feedback: React.FC<FeedbackProps> = ({ feature, identifier }) => {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);
  // Use a combination of a prefix and the identifier to create a unique key
  const feedbackKey = `feedback_${feature}_${identifier}`;

  useEffect(() => {
    // Check if feedback for this specific item has already been given in this session
    const existingFeedback = sessionStorage.getItem(feedbackKey);
    if (existingFeedback) {
      setFeedbackSubmitted(true);
    }
  }, [feedbackKey]);

  const handleFeedback = (rating: 'good' | 'bad') => {
    if (feedbackSubmitted) return;

    // Store feedback for this specific item in sessionStorage to prevent re-rating in the same session
    sessionStorage.setItem(feedbackKey, rating);

    // Append to the general feedback log in localStorage for persistence
    const allFeedback = JSON.parse(localStorage.getItem('sportsverse_feedback') || '[]');
    allFeedback.push({
      feature,
      identifier,
      rating,
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem('sportsverse_feedback', JSON.stringify(allFeedback));

    setFeedbackSubmitted(true);
  };

  if (feedbackSubmitted) {
    return (
      <div className="mt-6 text-center text-brand-success animate-fade-in">
        <p>Thanks for your feedback!</p>
      </div>
    );
  }

  return (
    <div className="mt-6 p-4 bg-brand-bg rounded-lg text-center animate-fade-in border border-brand-secondary/20">
      <p className="text-sm text-brand-secondary mb-3">Was this result helpful?</p>
      <div className="flex justify-center gap-4">
        <button
          onClick={() => handleFeedback('good')}
          className="p-2 rounded-full hover:bg-brand-success/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-success"
          aria-label="Good result"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-secondary hover:text-brand-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.085a2 2 0 00-1.736.97l-2.7 5.4M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
          </svg>
        </button>
        <button
          onClick={() => handleFeedback('bad')}
          className="p-2 rounded-full hover:bg-brand-danger/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-danger"
          aria-label="Bad result"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-secondary hover:text-brand-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.738 3h4.017c.163 0 .326.02.485.06L17 4m-7 10v5a2 2 0 002 2h.085a2 2 0 001.736-.97l2.7-5.4M17 4h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Feedback;
