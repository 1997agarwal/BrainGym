import React, { useState, useEffect } from 'react';
import { Brain, Volume2, VolumeX, Settings, HelpCircle, Flame, Trophy, Map } from 'lucide-react';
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
  onOpenPhilosophy,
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
  let level = 1;
  let levelTitle = 'Synaptic Novice';
  let nextLevelBP = 200;
  if (brainPoints >= 1200) {
    level = 5;
    levelTitle = 'Neural Vanguard';
    nextLevelBP = 2500;
  } else if (brainPoints >= 700) {
    level = 4;
    levelTitle = 'Systems Grandmaster';
    nextLevelBP = 1200;
  } else if (brainPoints >= 350) {
    level = 3;
    levelTitle = 'Deductive Master';
    nextLevelBP = 700;
  } else if (brainPoints >= 150) {
    level = 2;
    levelTitle = 'Synaptic Athlete';
    nextLevelBP = 350;
  }

  const progressPct = Math.min(100, Math.round((brainPoints / nextLevelBP) * 100));

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Title */}
        <div 
          onClick={() => { playTick(); onSelectMode('map'); }}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-pink-500 to-amber-400 p-[2px] shadow-md group-hover:scale-105 transition-transform duration-200">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
              <Brain className="w-6 h-6 text-indigo-600 group-hover:rotate-6 transition-transform duration-200" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-xl tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                BrainGym
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-black px-2.5 py-0.5 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 text-white uppercase tracking-wider shadow-sm">
                Levels
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-bold hidden md:block">
              Daily Resistance Training for the Mind
            </p>
          </div>
        </div>

        {/* Gamified Brain Points & Level Tracker */}
        <div className="hidden md:flex items-center gap-3 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-slate-50 to-indigo-50/50 border border-slate-200">
          <div className="w-7 h-7 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center font-black text-xs shadow-sm">
            ⚡
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-black text-slate-900">{brainPoints} BP</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-indigo-100 text-indigo-800">
                Lv {currentUser?.unlockedLevel || level} • {levelTitle}
              </span>
            </div>
            <div className="w-32 h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-400 via-pink-500 to-indigo-600 rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => { playTick(); onSelectMode('map'); }}
            className={`px-3 py-1.5 text-xs font-black rounded-lg transition-all flex items-center gap-1.5 ${
              currentMode === 'map'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>Levels Map</span>
          </button>
          <button
            onClick={() => { playTick(); onSelectMode('menu'); }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              currentMode === 'menu'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Free Arena
          </button>
          <button
            onClick={() => { playTick(); onSelectMode('blitz'); }}
            className={`px-3 py-1.5 text-xs font-black rounded-lg transition-all ${
              currentMode === 'blitz'
                ? 'bg-gradient-to-r from-amber-400 to-pink-500 text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            ⚡ Blitz
          </button>
          <button
            onClick={() => { playTick(); onSelectMode('hunter'); }}
            className={`px-3 py-1.5 text-xs font-black rounded-lg transition-all ${
              currentMode === 'hunter'
                ? 'bg-gradient-to-r from-fuchsia-600 to-rose-500 text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            🕵️ Hunter
          </button>
          <button
            onClick={() => { playTick(); onSelectMode('memory'); }}
            className={`px-3 py-1.5 text-xs font-black rounded-lg transition-all ${
              currentMode === 'memory'
                ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            🏰 Memory
          </button>
        </div>

        {/* Action Controls & Leaderboard */}
        <div className="flex items-center gap-2">
          {/* Leaderboard Trigger */}
          <button
            onClick={() => { playTick(); onOpenLeaderboard(); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black shadow-sm transition-all transform hover:-translate-y-0.5"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Leaderboard</span>
          </button>

          {/* Daily Streak & Workout Counter */}
          <div 
            title={`Daily Workout Streak: ${currentUser?.streakCount || 1} days | Today: ${currentUser?.todayWorkoutCount || 0}/5 drills`}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 text-xs font-black"
          >
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-bounce" />
            <span>{currentUser?.streakCount || 1}d</span>
            <span className="text-orange-300">•</span>
            <span className="text-[11px] text-orange-900">{currentUser?.todayWorkoutCount || 0}/5</span>
          </div>

          {/* Current User Avatar */}
          {currentUser && (
            <div 
              title={`${currentUser.username} (${currentUser.preferredTopic})`}
              className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-lg select-none"
            >
              {currentUser.avatar || '🧠'}
            </div>
          )}

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label={muted ? "Unmute sounds" : "Mute sounds"}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* Manifesto Trigger */}
          <button
            onClick={() => { playTick(); onOpenPhilosophy(); }}
            title="The Cognitive Atrophy Manifesto"
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-slate-700" />
          </button>

          {/* Settings Trigger */}
          <button
            onClick={() => { playTick(); onOpenSettings(); }}
            title="Settings & BYOK AI Key"
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <Settings className="w-4 h-4 text-slate-700" />
          </button>
        </div>

      </div>
    </header>
  );
};
