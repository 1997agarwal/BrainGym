import React, { useState, useEffect } from 'react';
import { Brain, Volume2, VolumeX, Settings, Flame, Trophy, Map, Gamepad2 } from 'lucide-react';
import { getAudioMuted, setAudioMuted, playTick } from '../utils/audio';
import { UserProfile } from '../services/storage';

interface HeaderProps {
  currentMode: 'map' | 'menu' | 'fermi' | 'lateral' | 'architecture' | 'blitz' | 'hunter' | 'memory';
  onSelectMode: (mode: 'map' | 'menu' | 'fermi' | 'lateral' | 'architecture' | 'blitz' | 'hunter' | 'memory') => void;
  onOpenPhilosophy: () => void;
  onOpenSettings: () => void;
  onOpenLeaderboard: () => void;
  currentUser: UserProfile | null;
}

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  onSelectMode,
  onOpenPhilosophy: _onOpenPhilosophy,
  onOpenSettings,
  onOpenLeaderboard,
  currentUser
}) => {
  const [muted, setMutedState] = useState<boolean>(false);

  useEffect(() => {
    setMutedState(getAudioMuted());
  }, []);

  const toggleSound = () => {
    const next = !muted;
    setMutedState(next);
    setAudioMuted(next);
    if (!next) {
      playTick();
    }
  };

  const brainPoints = currentUser?.brainPoints || 100;
  const currentLevel = currentUser?.unlockedLevel || 1;
  const streak = currentUser?.streakCount || 1;

  // Simple game navigation: Levels Map vs Quick Play
  const isMap = currentMode === 'map';
  const isFreePlay = currentMode !== 'map';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-indigo-100 shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 sm:py-0 sm:h-16 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Playful Brand Logo */}
        <div 
          onClick={() => { playTick(); onSelectMode('map'); }}
          className="flex items-center gap-2.5 cursor-pointer group select-none shrink-0"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-[2px] shadow-md group-hover:scale-105 transition-transform duration-200">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
              <Brain className="w-5 h-5 text-indigo-600 group-hover:rotate-6 transition-transform duration-200" />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
              BrainGym
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-black uppercase tracking-wider">
              Lv {currentLevel}
            </span>
          </div>
        </div>

        {/* Center: Clean 2-Pill Game Mode Switcher */}
        <div className="flex items-center bg-slate-100/90 p-1 rounded-2xl border border-slate-200 shadow-inner">
          <button
            onClick={() => { playTick(); onSelectMode('map'); }}
            className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-black rounded-xl whitespace-nowrap transition-all flex items-center gap-1.5 ${
              isMap
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <Map className="w-4 h-4" />
            <span>Map</span>
          </button>
          <button
            onClick={() => { playTick(); onSelectMode('menu'); }}
            className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-black rounded-xl whitespace-nowrap transition-all flex items-center gap-1.5 ${
              isFreePlay
                ? 'bg-gradient-to-r from-pink-500 to-amber-500 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Quick Play</span>
          </button>
        </div>

        {/* Right: Intuitive Game Stats & Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* BP Currency Pill */}
          <div 
            title="Brain Points (BP): Earned by solving puzzles and thinking deeply"
            className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 font-black text-xs sm:text-sm shadow-sm"
          >
            <span className="text-sm sm:text-base">⚡</span>
            <span>{brainPoints}</span>
            <span className="text-[10px] text-amber-700 font-bold hidden md:inline">BP</span>
          </div>

          {/* Daily Streak Pill */}
          <div 
            title={`Daily Workout Streak: ${streak} day${streak > 1 ? 's' : ''}`}
            className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-2xl bg-orange-50 border-2 border-orange-300 text-orange-900 font-black text-xs sm:text-sm shadow-sm"
          >
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
            <span>{streak}d</span>
          </div>

          {/* Leaderboard Button */}
          <button
            onClick={() => { playTick(); onOpenLeaderboard(); }}
            title="Leaderboard: See top thinkers"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 border-2 border-amber-400 text-amber-950 flex items-center justify-center font-black shadow-sm transition-all transform hover:scale-105"
          >
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-amber-950" />
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={muted ? "Unmute sound effects" : "Mute sound effects"}
            aria-label={muted ? "Unmute sounds" : "Mute sounds"}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* Settings / User Avatar */}
          <button
            onClick={() => { playTick(); onOpenSettings(); }}
            title={currentUser ? `${currentUser.username}'s Profile & Settings` : "Settings & Topics"}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 flex items-center justify-center text-slate-700 text-base sm:text-lg transition-transform hover:scale-105"
          >
            {currentUser?.avatar || <Settings className="w-4 h-4 text-slate-700" />}
          </button>
        </div>

      </div>
    </header>
  );
};
