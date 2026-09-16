import React, { useState, useEffect } from 'react';
import { Brain, Volume2, VolumeX, Settings, HelpCircle, Flame, Zap } from 'lucide-react';
import { getAudioMuted, setAudioMuted, playTick, playChime } from '../utils/audio';

interface HeaderProps {
  currentMode: 'menu' | 'fermi' | 'lateral' | 'architecture' | 'blitz';
  onSelectMode: (mode: 'menu' | 'fermi' | 'lateral' | 'architecture' | 'blitz') => void;
  onOpenPhilosophy: () => void;
  onOpenSettings: () => void;
  completedCount: number;
  brainPoints: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  onSelectMode,
  onOpenPhilosophy,
  onOpenSettings,
  completedCount,
  brainPoints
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

  // Determine Player Level based on Brain Points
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
          onClick={() => { playTick(); onSelectMode('menu'); }}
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
                Anti-Atrophy
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-bold hidden md:block">
              Daily Resistance Training for the Human Mind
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
                Lv {level} • {levelTitle}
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

        {/* Discipline Navigation Switcher */}
        {currentMode !== 'menu' && (
          <div className="hidden lg:flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => { playTick(); onSelectMode('menu'); }}
              className="px-3 py-1.5 text-xs font-bold rounded-lg transition-all text-slate-600 hover:text-slate-900"
            >
              Hub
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
              onClick={() => { playTick(); onSelectMode('fermi'); }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                currentMode === 'fermi'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🧮 Fermi
            </button>
            <button
              onClick={() => { playTick(); onSelectMode('lateral'); }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                currentMode === 'lateral'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🧩 Lateral
            </button>
            <button
              onClick={() => { playTick(); onSelectMode('architecture'); }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                currentMode === 'architecture'
                  ? 'bg-white text-amber-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ⚖️ Architecture
            </button>
          </div>
        )}

        {/* Action Controls & Quick Play */}
        <div className="flex items-center gap-2">
          {/* Quick Blitz Launch CTA */}
          <button
            onClick={() => { playChime(); onSelectMode('blitz'); }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-pink-500 hover:from-amber-500 hover:to-pink-600 text-white text-xs font-black shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Quick Blitz</span>
          </button>

          {/* Daily Streak Flame */}
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 text-xs font-black">
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-bounce" />
            <span>{completedCount}</span>
          </div>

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
            title="Settings & Optional BYOK AI Key"
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <Settings className="w-4 h-4 text-slate-700" />
          </button>
        </div>

      </div>
    </header>
  );
};
