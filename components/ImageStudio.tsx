
import React, { useState, useCallback } from 'react';
import { generateImage, generateImageCaption } from '../services/geminiService';
import { Sport, Category, ImageStyle } from '../types';
import { SPORTS, IMAGE_STYLE_OPTIONS } from '../constants';
import LoadingSpinner from './LoadingSpinner';
import GeneratedImage from './GeneratedImage';

interface ImageStudioProps {
  selectedSport: Sport;
}

const ImageStudio: React.FC<ImageStudioProps> = ({ selectedSport }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [imageStyle, setImageStyle] = useState<ImageStyle>(ImageStyle.Photorealistic);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedCaption, setGeneratedCaption] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedSportName = SPORTS.find(s => s.id === selectedSport)?.name || 'Sports';

  const handleGenerate = useCallback(async (event: React.FormEvent) => {
    event.preventDefault();
    if (!prompt) {
      setError('Please enter a prompt to generate an image.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    setGeneratedCaption(null);

    const fullPrompt = `${prompt}, in the style of ${imageStyle}. The image should be related to the sport of ${selectedSportName}.`;
    const captionPrompt = `Generate a short, punchy, and exciting caption for an AI-generated image depicting: "${prompt}". The style is ${imageStyle} and the sport is ${selectedSportName}.`;

    try {
      const [imageBase64, caption] = await Promise.all([
        generateImage(fullPrompt),
        generateImageCaption(captionPrompt)
      ]);
      setGeneratedImage(imageBase64);
      setGeneratedCaption(caption);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, imageStyle, selectedSportName]);

  const handleReset = () => {
    setGeneratedImage(null);
    setGeneratedCaption(null);
    setError(null);
    setPrompt('');
  };

  if (isLoading) {
    return <LoadingSpinner title="Generating Your Masterpiece..." category={Category.ImageStudio} sport={selectedSport} />;
  }
  
  if (generatedImage) {
    return <GeneratedImage 
      imageSrc={`data:image/jpeg;base64,${generatedImage}`} 
      caption={generatedCaption}
      onReset={handleReset}
      feature={Category.ImageStudio}
    />
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <h2 className="text-3xl text-center font-bold mb-2">AI Edits & Image Studio</h2>
      <p className="text-lg text-center text-brand-secondary mb-8">
        Bring your wildest {selectedSportName} ideas to life. What do you want to create?
      </p>
      <div className="bg-brand-surface p-8 rounded-xl shadow-lg">
        <form onSubmit={handleGenerate} className="space-y-6">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-brand-secondary mb-2">Prompt</label>
            <textarea
              id="prompt"
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`e.g., "A futuristic soccer stadium on Mars" or "LeBron James dunking from the moon"`}
              className="w-full bg-brand-bg border border-brand-secondary rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </div>
          <div>
            <label htmlFor="style" className="block text-sm font-medium text-brand-secondary mb-2">Art Style</label>
            <select
              id="style"
              value={imageStyle}
              onChange={(e) => setImageStyle(e.target.value as ImageStyle)}
              className="w-full bg-brand-bg border border-brand-secondary rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              {IMAGE_STYLE_OPTIONS.map(style => (
                <option key={style} value={style}>{style}</option>
              ))}
            </select>
          </div>
          {error && <p role="alert" className="text-brand-primary text-sm animate-fade-in">{error}</p>}
          <button type="submit" className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
            Generate Image
          </button>
        </form>
      </div>
    </div>
  );
};

export default ImageStudio;
