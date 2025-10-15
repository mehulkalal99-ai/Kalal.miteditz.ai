
import React from 'react';
import { Category } from '../types';
import Feedback from './Feedback';

interface GeneratedImageProps {
  imageSrc: string;
  caption: string | null;
  onReset: () => void;
  feature: Category;
}

const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageSrc, caption, onReset, feature }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = 'sportsverse-creation.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
    
  return (
    <div className="text-center animate-fade-in">
      <h2 className="text-3xl font-bold mb-4">Your Masterpiece is Ready!</h2>
      <div className="relative group">
        <img src={imageSrc} alt="Generated sports art" className="rounded-lg shadow-xl mx-auto max-w-full h-auto" />
      </div>
      {caption && (
        <blockquote className="mt-6">
          <p className="text-xl italic text-brand-text">"{caption}"</p>
        </blockquote>
      )}
      <div className="mt-8 flex justify-center gap-4">
        <button
          onClick={handleDownload}
          className="bg-brand-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
        >
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
          Download
        </button>
        <button
          onClick={onReset}
          className="bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.885-.666A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566z" clipRule="evenodd" /></svg>
          Create Another
        </button>
      </div>
      <Feedback feature={feature} identifier={caption || imageSrc} />
    </div>
  );
};

export default GeneratedImage;
