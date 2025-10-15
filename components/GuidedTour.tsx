import React from 'react';

interface GuidedTourProps {
    onEnd: () => void;
}

const GuidedTour: React.FC<GuidedTourProps> = ({ onEnd }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 animate-fade-in">
            <div className="bg-brand-surface p-8 rounded-2xl shadow-2xl max-w-lg w-full text-center border-2 border-brand-primary/50 mx-4">
                <h2 className="text-3xl font-bold text-brand-yellow mb-4">
                    Welcome to the SportsVerse!
                </h2>
                <p className="text-brand-secondary mb-6">
                    This is your all-in-one AI sports companion. To get the best experience, sign in to create your profile.
                </p>
                
                <div className="mb-8 flex justify-center">
                    {/* The Google Sign-In button will be rendered here by the Header's logic */}
                    <div id="google-signin-button-tour"></div>
                </div>

                <div className="text-left space-y-4 mb-8">
                    <div className="flex items-start gap-3">
                        <span className="text-brand-primary text-xl font-bold">🎨</span>
                        <p><strong className="text-brand-text">Create AI Edits:</strong> Turn your ideas into stunning sports art and posters.</p>
                    </div>
                    <div className="flex items-start gap-3">
                         <span className="text-brand-primary text-xl font-bold">📊</span>
                        <p><strong className="text-brand-text">Analyze Players:</strong> Compare any two athletes with detailed AI-powered insights.</p>
                    </div>
                    <div className="flex items-start gap-3">
                         <span className="text-brand-primary text-xl font-bold">🎙️</span>
                        <p><strong className="text-brand-text">Generate Commentary:</strong> Create epic, play-by-play calls for any sports moment.</p>
                    </div>
                </div>

                <button
                    onClick={onEnd}
                    className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
                >
                    Start Exploring
                </button>
            </div>
        </div>
    );
};

export default GuidedTour;
