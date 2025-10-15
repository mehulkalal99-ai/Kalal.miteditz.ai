import React, { useState, useEffect } from 'react';
import { UserProfile, LeaderboardEntry } from '../types';

interface ProfilePageProps {
  user: UserProfile;
  onLogout: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onLogout }) => {
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    
    useEffect(() => {
        const storedLeaderboard = localStorage.getItem('sportsverse_leaderboard');
        if (storedLeaderboard) {
            const parsed: LeaderboardEntry[] = JSON.parse(storedLeaderboard);
            // Sort by score descending
            parsed.sort((a, b) => b.score - a.score);
            setLeaderboard(parsed);
        }
    }, []);

    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="bg-brand-surface p-8 rounded-xl shadow-lg">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    <img src={user.picture} alt="Profile" className="w-24 h-24 rounded-full border-4 border-brand-primary" />
                    <div className="text-center sm:text-left">
                        <h2 className="text-3xl font-bold text-brand-text">{user.name}</h2>
                        <p className="text-brand-secondary">{user.email}</p>
                        <button 
                            onClick={onLogout}
                            className="mt-4 bg-brand-danger text-white font-semibold py-2 px-4 rounded-lg text-sm hover:bg-opacity-90 transition-colors"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-brand-secondary/30">
                    <h3 className="text-2xl font-bold text-center text-brand-yellow mb-6">Trivia Leaderboard</h3>
                    {leaderboard.length > 0 ? (
                        <div className="space-y-3">
                            {leaderboard.map((entry, index) => (
                                <div key={entry.email} className={`flex items-center p-3 rounded-lg ${entry.email === user.email ? 'bg-brand-primary/20 border-2 border-brand-primary' : 'bg-brand-bg'}`}>
                                    <span className="font-bold text-lg w-8">{index + 1}.</span>
                                    <img src={entry.picture} alt={entry.name} className="w-10 h-10 rounded-full mx-4" />
                                    <span className="flex-1 font-semibold text-brand-text truncate">{entry.name}</span>
                                    <span className="font-bold text-brand-primary text-lg">{entry.score} pts</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-brand-secondary">No scores yet. Play a game of trivia to get on the board!</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
