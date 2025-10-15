
import React, { useState, useCallback } from 'react';
import { generateFusedImage, generateImageCaption } from '../services/geminiService';
import { Sport, Category } from '../types';
import { SPORTS } from '../constants';
import LoadingSpinner from './LoadingSpinner';
import GeneratedImage from './GeneratedImage';

interface PhotoFusionProps {
  selectedSport: Sport;
}

const PhotoFusion: React.FC<PhotoFusionProps> = ({ selectedSport }) => {
  const [userImage, setUserImage] = useState<{file: File, preview: string} | null>(null);
  const [celebrityName, setCelebrityName] = useState('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedCaption, setGeneratedCaption] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedSportName = SPORTS.find(s => s.id === selectedSport)?.name || 'Sports';

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if(file.size > 4 * 1024 * 1024) {
          setError("Image size should be less than 4MB.");
          return;
      }
      setError(null);
      setUserImage({
          file: file,
          preview: URL.createObjectURL(file)
      });
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
      return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => resolve((reader.result as string).split(',')[1]);
          reader.onerror = error => reject(error);
      });
  }

  const handleGenerate = useCallback(async (event: React.FormEvent) => {
    event.preventDefault();
    if (!userImage || !celebrityName) {
      setError('Please upload your photo and enter a celebrity name.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    setGeneratedCaption(null);

    try {
        const base64Image = await fileToBase64(userImage.file);
        
        const captionPrompt = `Create a short, powerful, and energetic caption for a fused image of me (a fan) and ${celebrityName}, the ${selectedSportName} legend. Make it sound epic and inspiring.`;

        const [fusedImageBase64, caption] = await Promise.all([
            generateFusedImage(base64Image, userImage.file.type, celebrityName, selectedSportName),
            generateImageCaption(captionPrompt)
        ]);
        
        setGeneratedImage(fusedImageBase64);
        setGeneratedCaption(caption);

    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [userImage, celebrityName, selectedSportName]);


  const handleReset = () => {
    setGeneratedImage(null);
    setGeneratedCaption(null);
    setError(null);
    setUserImage(null);
    setCelebrityName('');
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <h2 className="text-3xl text-center font-bold mb-2">Photo Fusion Studio</h2>
      <p className="text-lg text-center text-brand-secondary mb-8">
        Upload your photo, name your hero, and create a legendary team-up.
      </p>

      <div className="bg-brand-surface p-8 rounded-xl shadow-lg" aria-live="polite" role="region">
        {!isLoading && !generatedImage && (
          <form onSubmit={handleGenerate} className="space-y-6 animate-fade-in">
            <div>
              <label htmlFor="photo-upload" className="block text-sm font-medium text-brand-secondary mb-2">1. Upload Your Photo</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-brand-secondary border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  {userImage ? (
                     <img src={userImage.preview} alt="Your preview" className="mx-auto h-24 w-24 rounded-full object-cover" />
                  ) : (
                    <svg className="mx-auto h-12 w-12 text-brand-secondary" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  <div className="flex text-sm text-gray-600">
                    <label htmlFor="photo-upload" className="relative cursor-pointer bg-brand-bg rounded-md font-medium text-brand-primary hover:text-red-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-primary px-2">
                      <span>{userImage ? 'Change photo' : 'Upload a file'}</span>
                      <input id="photo-upload" name="photo-upload" type="file" className="sr-only" accept="image/png, image/jpeg" onChange={handleFileChange} />
                    </label>
                    <p className="pl-1 text-brand-secondary">or drag and drop</p>
                  </div>
                  <p className="text-xs text-brand-secondary">PNG, JPG up to 4MB</p>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="celebrity" className="block text-sm font-medium text-brand-secondary mb-2">2. Name Your Favorite Sportsperson</label>
              <input
                type="text"
                id="celebrity"
                value={celebrityName}
                onChange={(e) => setCelebrityName(e.target.value)}
                placeholder="e.g., Michael Jordan"
                className="w-full bg-brand-bg border border-brand-secondary rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-brand-primary"
              />
            </div>
            
            {error && <p role="alert" className="text-brand-primary text-sm animate-fade-in">{error}</p>}

            <button type="submit" disabled={!userImage || !celebrityName} className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
              Generate Fusion
            </button>
          </form>
        )}

        {isLoading && <LoadingSpinner title="Fusing Photos..." category={Category.PhotoFusion} sport={selectedSport} />}
        
        {!isLoading && generatedImage && (
          <GeneratedImage 
            imageSrc={`data:image/jpeg;base64,${generatedImage}`} 
            caption={generatedCaption}
            onReset={handleReset}
            feature={Category.PhotoFusion}
          />
        )}
      </div>
    </div>
  );
};

export default PhotoFusion;
