import React, { useEffect, useRef, useState } from 'react';
import { UserProfile } from '../types';

declare global {
  // Fix: Add google to the Window interface for TypeScript
  interface Window {
    google: any;
  }
}

interface HeaderProps {
  user: UserProfile | null;
  onLogin: (credential: string) => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogin, onLogout }) => {
  const signInButtonRef = useRef<HTMLDivElement>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleCredentialResponse = (response: any) => {
    onLogin(response.credential);
  };

  const initializeGoogleSignIn = () => {
    try {
      if (!window.google || !window.google.accounts) return;

      window.google.accounts.id.initialize({
        // =================================================================================
        // IMPORTANT FOR PRODUCTION: Replace this with your actual Google Client ID
        // You can get one from the Google Cloud Console for your project.
        // =================================================================================
        client_id: process.env.GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
        callback: handleCredentialResponse,
      });

      if (signInButtonRef.current) {
        // Fix: Corrected typo from signInButton to signInButtonRef
        window.google.accounts.id.renderButton(
          signInButtonRef.current,
          { theme: 'outline', size: 'large', type: 'standard', text: 'signin_with' }
        );
      }
      
      const tourButtonPlaceholder = document.getElementById('google-signin-button-tour');
      if (tourButtonPlaceholder) {
          window.google.accounts.id.renderButton(
              tourButtonPlaceholder,
              { theme: 'outline', size: 'large', type: 'standard', text: 'signin_with' }
          );
      }
    } catch (error) {
      console.error("Error initializing Google Sign-In:", error);
    }
  };
  
  useEffect(() => {
    // This effect ensures the Google Sign-In is initialized once the script is loaded
    if (window.google) {
      initializeGoogleSignIn();
    }
  }, []); // Runs once on component mount

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);


  return (
    <header className="bg-brand-surface shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-4">
            <span className="text-4xl" role="img" aria-label="stadium">🏟️</span>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-brand-text">kalal.miteditz.ai</h1>
              <p className="text-xs text-brand-secondary hidden sm:block">Your first sports news</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
          <a 
            href="https://youtube.com/@miteditz29?si=gy3ToJ_2T3jeeNx3" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-brand-secondary hover:text-brand-primary transition-colors"
            aria-label="Miteditz YouTube Channel"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10,15l5.19-3L10,9V15z M21.56,7.17c-0.15-0.55-0.59-0.99-1.14-1.14C19.32,5.75,12,5.75,12,5.75s-7.32,0-8.42,0.28 c-0.55,0.15-0.99,0.59-1.14,1.14C2.18,8.27,2.18,12,2.18,12s0,3.73,0.28,4.83c0.15,0.55,0.59,0.99,1.14,1.14 c1.1,0.28,8.42,0.28,8.42,0.28s7.32,0,8.42-0.28c0.55-0.15,0.99-0.59,1.14-1.14C21.82,15.73,21.82,12,21.82,12 S21.82,8.27,21.56,7.17z"/>
            </svg>
          </a>
          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button onClick={() => setShowDropdown(!showDropdown)} className="focus:outline-none rounded-full" aria-haspopup="true" aria-expanded={showDropdown}>
                <img src={user.picture} alt="User" className="w-10 h-10 rounded-full border-2 border-brand-primary" />
              </button>
              {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-brand-surface rounded-md shadow-lg py-1 z-50 animate-fade-in ring-1 ring-brand-secondary/20">
                    <div className="px-4 py-2 text-sm text-brand-text border-b border-brand-secondary/20">
                      <p className="font-semibold truncate">{user.name}</p>
                      <p className="text-xs text-brand-secondary truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={() => { onLogout(); setShowDropdown(false); }}
                      className="block w-full text-left px-4 py-2 text-sm text-brand-text hover:bg-brand-secondary/20"
                    >
                      Sign Out
                    </button>
                  </div>
              )}
            </div>
          ) : (
            <div ref={signInButtonRef}></div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;