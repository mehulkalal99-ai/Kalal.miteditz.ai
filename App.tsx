
import React, { useState, useEffect } from 'react';
import { Sport, Category, UserProfile } from './types';
import { decodeJwt } from './utils/jwt';
import { CATEGORIES } from './constants';
import SportSelector from './components/SportSelector';
import CategorySelector from './components/CategorySelector';
import Header from './components/Header';
import ImageStudio from './components/ImageStudio';
import PhotoFusion from './components/PhotoFusion';
import StatAnalyzer from './components/StatAnalyzer';
import CommentaryGenerator from './components/CommentaryGenerator';
import FantasyTeamBuilder from './components/FantasyTeamBuilder';
import HallOfFame from './components/HallOfFame';
import NewsFeed from './components/NewsFeed';
import MiniGames from './components/MiniGames';
import ProfilePage from './components/ProfilePage';
import GuidedTour from './components/GuidedTour';
import ComingSoon from './components/ComingSoon';


const App: React.FC = () => {
  const [selectedSport, setSelectedSport] = useState<Sport | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ImageStudio);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showTour, setShowTour] = useState(false);

  useEffect(() => {
    // Check for saved user session
    const savedUser = localStorage.getItem('sportsverse_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // Check if the user has seen the tour
    const hasSeenTour = localStorage.getItem('sportsverse_tour_seen');
    if (!hasSeenTour) {
      setShowTour(true);
    }
  }, []);

  const handleLogin = (credential: string) => {
    const profileObj = decodeJwt(credential);
    if (profileObj) {
        const userProfile: UserProfile = {
            name: profileObj.name,
            email: profileObj.email,
            picture: profileObj.picture,
        };
        setUser(userProfile);
        localStorage.setItem('sportsverse_user', JSON.stringify(userProfile));
        if(showTour) handleEndTour(); // Close tour on successful sign in
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('sportsverse_user');
    setSelectedCategory(Category.ImageStudio); // Reset to default view
  };

  const handleEndTour = () => {
    setShowTour(false);
    localStorage.setItem('sportsverse_tour_seen', 'true');
  };

  const resetSelection = () => {
    setSelectedSport(null);
  };
  
  const renderFeatureComponent = () => {
    if (!selectedSport) return null;

    switch (selectedCategory) {
      case Category.ImageStudio:
        return <ImageStudio selectedSport={selectedSport} />;
      case Category.PhotoFusion:
        return <PhotoFusion selectedSport={selectedSport} />;
      case Category.Analyzer:
        return <StatAnalyzer selectedSport={selectedSport} />;
      case Category.Commentary:
        return <CommentaryGenerator selectedSport={selectedSport} />;
      case Category.Fantasy:
        return <FantasyTeamBuilder selectedSport={selectedSport} />;
      case Category.HallOfFame:
        return <HallOfFame selectedSport={selectedSport} />;
      case Category.News:
        return <NewsFeed selectedSport={selectedSport} />;
      case Category.MiniGames:
        return <MiniGames selectedSport={selectedSport} user={user} />;
      case Category.Profile:
        return <ProfilePage user={user!} onLogout={handleLogout} />;
      default:
        const category = CATEGORIES.find(c => c.id === selectedCategory);
        return <ComingSoon categoryName={category?.name || "Feature"} selectedSport={selectedSport} />;
    }
  };


  return (
    <>
      {showTour && <GuidedTour onEnd={handleEndTour} />}
      <div className="bg-brand-bg min-h-screen text-brand-text font-sans flex flex-col">
        <Header user={user} onLogin={handleLogin} onLogout={handleLogout} />
        <main className="container mx-auto px-4 sm:px-6 py-8 flex-grow">
          {!selectedSport ? (
            <div className="text-center animate-fade-in">
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-brand-yellow">Welcome to the SportsVerse</h1>
              <p className="text-lg sm:text-xl text-brand-secondary mb-12">Your AI-powered portal to the world of sports. <br/> Select your arena to begin.</p>
              <SportSelector onSelect={setSelectedSport} />
            </div>
          ) : (
            <div className="animate-fade-in">
              <button onClick={resetSelection} className="text-brand-secondary hover:text-brand-primary mb-6 transition-colors duration-300 group flex items-center gap-2">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:-translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" /></svg>
                Back to Sports
              </button>
              <CategorySelector onSelect={setSelectedCategory} selectedCategory={selectedCategory} user={user} />
              <div className="mt-8">{renderFeatureComponent()}</div>
            </div>
          )}
        </main>
        <footer className="text-center py-4 text-brand-secondary text-sm border-t border-brand-surface mt-auto">
          <p>&copy; {new Date().getFullYear()} kalal.miteditz.ai. All Rights Reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default App;
