import React from 'react';
import { Sport, Category, ImageStyle, CommentaryStyle } from './types';

const SoccerIcon = () => <span role="img" aria-label="soccer ball" className="text-4xl sm:text-5xl">⚽</span>;
const BasketballIcon = () => <span role="img" aria-label="basketball" className="text-4xl sm:text-5xl">🏀</span>;
const F1Icon = () => <span role="img" aria-label="racing car" className="text-4xl sm:text-5xl">🏎️</span>;
const CricketIcon = () => <span role="img" aria-label="cricket bat and ball" className="text-4xl sm:text-5xl">🏏</span>;
const TennisIcon = () => <span role="img" aria-label="tennis racket and ball" className="text-4xl sm:text-5xl">🎾</span>;
const NFLIcon = () => <span role="img" aria-label="american football" className="text-4xl sm:text-5xl">🏈</span>;


export const SPORTS = [
  { id: Sport.Soccer, name: 'Soccer', icon: <SoccerIcon /> },
  { id: Sport.Basketball, name: 'Basketball', icon: <BasketballIcon /> },
  { id: Sport.F1, name: 'Formula 1', icon: <F1Icon /> },
  { id: Sport.Cricket, name: 'Cricket', icon: <CricketIcon /> },
  { id: Sport.Tennis, name: 'Tennis', icon: <TennisIcon /> },
  { id: Sport.NFL, name: 'NFL', icon: <NFLIcon /> },
];

export const CATEGORIES = [
  { id: Category.ImageStudio, name: 'AI Edits & Image Studio' },
  { id: Category.PhotoFusion, name: 'Photo Fusion' },
  { id: Category.Analyzer, name: 'Stat Analyzer' },
  { id: Category.Commentary, name: 'Commentary Generator' },
  { id: Category.Fantasy, name: 'Fantasy Team Builder' },
  { id: Category.HallOfFame, name: 'Hall of Fame' },
  { id: Category.News, name: 'News & Live Stats' },
  { id: Category.MiniGames, name: 'Mini Games & Challenges' },
  { id: Category.Profile, name: 'My Profile', isProfile: true }, // Added Profile
];

export const IMAGE_STYLE_OPTIONS = Object.values(ImageStyle);
export const COMMENTARY_STYLE_OPTIONS = Object.values(CommentaryStyle);

export const FEATURE_LOADING_MESSAGES: Record<Category, Partial<Record<Sport | 'default', string[]>>> = {
  [Category.ImageStudio]: {
    default: [
      "Mixing digital paints... 🎨",
      "Consulting the muse of sports photography... 📸",
      "Stretching the canvas for your masterpiece...",
      "Rendering epic sports moments...",
      "Applying the final varnish...",
      "Choosing the right filter for glory...",
    ],
    [Sport.Soccer]: ["Lacing up the virtual boots... 👟", "Perfecting the Panenka pixel by pixel...", "Designing the perfect top-corner free kick... 🥅"],
    [Sport.Basketball]: ["Inflating the digital basketball... 🏀", "Practicing our free-throws...", "Perfecting the splash of the net... 💦"],
    [Sport.F1]: ["Tuning the engine... 🔧", "Checking the tire pressures...", "Rendering sparks from the underfloor... ✨"],
    [Sport.Cricket]: ["Polishing the leather on a digital cherry 🔴...", "Illustrating a perfect cover drive 🏏...", "Chalking the virtual crease..."],
    [Sport.Tennis]: ["Stringing the virtual racket...", "Painting the lines on a digital Centre Court...", "Capturing the intensity of a tie-break... 🎾"],
    [Sport.NFL]: ["Drawing up the perfect Hail Mary play... 🏈", "Designing a Super Bowl halftime show... 🎤", "Polishing the Lombardi trophy... 🏆"],
  },
  [Category.PhotoFusion]: {
    default: [
      "Initiating the ultimate team-up... 🤝",
      "Fusing fan power with star power... 🌟",
      "Creating a legendary duo...",
      "Blending pixels and passion...",
      "Warming up the fusion reactor...",
    ],
    [Sport.Soccer]: ["Swapping jerseys in the digital locker room... 👕", "Synchronizing our victory celebrations..."],
    [Sport.Basketball]: ["Practicing the fusion alley-oop... 🏀", "Designing our signature handshake..."],
    [Sport.F1]: ["Performing a tandem pit stop... 🏎️", "Sharing the winner's champagne... 🍾"],
    [Sport.Cricket]: ["Padding up for a legendary partnership... 🏏", "Preparing for a 100-run stand..."],
    [Sport.Tennis]: ["Preparing for a celebrity doubles match... 🎾", "High-fiving at the net..."],
    [Sport.NFL]: ["Getting ready for a post-touchdown celebration... 🎉", "Huddling up for the final play..."],
  },
  [Category.Analyzer]: {
    default: [
      "Crunching the numbers... 🧮",
      "Analyzing career statistics...",
      "Consulting with virtual scouts... 🕵️",
      "Running thousands of simulations...",
      "Debating with the AI pundits...",
      "Searching the archives for hidden stats...",
    ],
    [Sport.Soccer]: ["Reviewing the VAR footage... 🖥️", "Calculating xG (Expected Goals)...", "Debating offside calls with the AI linesman..."],
    [Sport.Basketball]: ["Checking the shot charts... 📈", "Measuring vertical leaps...", "Calculating Player Efficiency Ratings..."],
    [Sport.F1]: ["Analyzing telemetry data... 📊", "Timing pit stops to the millisecond...", "Optimizing the racing line..."],
    [Sport.Cricket]: ["Checking the run rate calculations...", "Appealing to the third umpire... ☝️", "Analyzing spin vs. pace..."],
    [Sport.Tennis]: ["Counting the unforced errors...", "Tracking ace percentages... 🎯", "Reviewing Hawk-Eye footage..."],
    [Sport.NFL]: ["Reviewing the game tape... 📼", "Breaking down the offensive line...", "Calculating quarterback ratings..."],
  },
  [Category.Commentary]: {
    default: [
      "Clearing our throats... 🎙️",
      "Finding the right words for the moment...",
      "Stepping into the commentary booth...",
      "Checking the instant replay... 📺",
      "Building the pre-game hype...",
      "Consulting our book of clichés...",
    ],
    [Sport.Soccer]: ["'It's a game of two halves, and we're generating one of them!'", "'GOOOOOAL! Just kidding, still generating...'"],
    [Sport.Basketball]: ["'From downtown! The AI is on fire!' 🔥", "'He's heating up!'"],
    [Sport.F1]: ["'It's lights out and away we... generate!' 🚥", "Going wheel-to-wheel with the dictionary..."],
    [Sport.Cricket]: ["'Howzat for a commentary!?'", "The AI is hitting this one for six... 🏏"],
    [Sport.Tennis]: ["'Advantage, AI...'", "This commentary is an ace... 🎾"],
    [Sport.NFL]: ["'Touchdown! Or it will be, in a moment...'", "The AI is going for it on 4th and long..."],
  },
  [Category.Fantasy]: {
    default: [
      "Scouting for talent... 👀",
      "Negotiating virtual contracts... 📝",
      "Setting the draft board...",
      "Building a championship roster... 🏆",
      "Looking for a diamond in the rough...",
      "Calling our secret sources for tips...",
    ],
    [Sport.Soccer]: ["Looking for the next wonderkid...", "Finding a reliable penalty taker..."],
    [Sport.Basketball]: ["Finding the next unicorn draft pick... 🦄", "Searching for a triple-double machine..."],
    [Sport.F1]: ["Selecting the perfect driver-constructor combo... 🏎️", "Playing our 'turbo' chip..."],
    [Sport.Cricket]: ["Picking a balanced attack of spinners and pacemen...", "Searching for an all-rounder..."],
    [Sport.Tennis]: ["Assembling a team for all court surfaces...", "Finding a dark horse for the tournament..."],
    [Sport.NFL]: ["Finding a sleeper pick for the late rounds... 😴", "Drafting a lockdown defense..."],
  },
  [Category.HallOfFame]: {
    default: [
        "Dusting off the history books... 📚",
        "Polishing the virtual trophies... 🏆",
        "Unveiling the giants of the game...",
        "Writing the legends into stone...",
        "Preparing the induction speech...",
    ],
    [Sport.Cricket]: ["Carving legendary bats from digital willow..."],
    [Sport.Tennis]: ["Engraving names on the Wimbledon trophy..."],
    [Sport.NFL]: ["Stitching names on a gold jacket..."],
  },
  [Category.News]: { 
    default: [
        "Checking the latest headlines... 📰",
        "Getting updates from the wire...",
        "Sourcing insider information... 🤫",
        "Fact-checking the rumors...",
        "Preparing the morning sports report...",
    ] 
  },
  [Category.MiniGames]: { 
    default: [
        "Writing the ultimate trivia question... 🤔",
        "Consulting the sports almanac...",
        "Preparing the buzzer... 🚨",
        "Thinking of some tricky wrong answers...",
        "Making sure this question is a real head-scratcher...",
    ] 
  },
  [Category.Profile]: { default: [] },
};
