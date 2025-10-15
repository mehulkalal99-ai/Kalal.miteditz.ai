
export enum Sport {
  Soccer = 'soccer',
  Basketball = 'basketball',
  F1 = 'f1',
  Cricket = 'cricket',
  Tennis = 'tennis',
  NFL = 'nfl',
}

export enum Category {
  ImageStudio = 'image-studio',
  PhotoFusion = 'photo-fusion',
  Analyzer = 'analyzer',
  Commentary = 'commentary',
  Fantasy = 'fantasy',
  HallOfFame = 'hall-of-fame',
  News = 'news',
  MiniGames = 'mini-games',
  Profile = 'profile',
}

export enum ImageStyle {
  Photorealistic = 'Photorealistic',
  Anime = 'Anime',
  PixelArt = 'Pixel Art',
  ComicBook = 'Comic Book',
  FantasyArt = 'Fantasy Art',
  Vintage = 'Vintage Poster',
}

export enum CommentaryStyle {
  Hype = 'Hype & Energetic',
  Analytical = 'Analytical & Tactical',
  Humorous = 'Humorous & Witty',
  Poetic = 'Poetic & Dramatic',
}

export interface UserProfile {
  email: string;
  name: string;
  picture: string;
}

export interface PlayerProfile {
  name: string;
  team: string;
  position: string;
  stats: Record<string, string | number>;
  analysis: string;
}

export interface TriviaQuestion {
  question: string;
  options: string[];
  answer: string;
}

export interface LeaderboardEntry {
    name: string;
    picture: string;
    score: number;
    email: string;
}

export interface FantasyPlayer {
  name: string;
  position: string;
  rationale: string;
}
