import React, { useState, useEffect } from 'react';
import { Brain, Volume2, VolumeX, Sparkles, Settings, HelpCircle } from 'lucide-react';
import { getAudioMuted, setAudioMuted, playTick } from '../utils/audio';

interface HeaderProps {
  currentMode: 'menu' | 'fermi' | 'lateral' | 'architecture';
  onSelectMode: (mode: 'menu' | 'fermi' | 'lateral' | 'architecture') => void;
  onOpenPhilosophy: () => void;
  onOpenSettings: () => void;
  completedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  onSelectMode,
  onOpenPhilosophy,
  onOpenSettings,
  completedCount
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

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Title */}
        <div 
          onClick={() => { playTick(); onSelectMode('menu'); }}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 p-[1px] shadow-sm group-hover:scale-105 transition-transform duration-200">
            <div className="w-full h-full bg-white rounded-[11px] flex items-center justify-center">
              <Brain className="w-5 h-5 text-indigo-600 group-hover:rotate-6 transition-transform duration-200" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                BrainGym
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/60 uppercase tracking-wider">
                Anti-Atrophy
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium hidden md:block">
              Daily Resistance Training for the Human Mind
            </p>
          </div>
        </div>

        {/* Workout Mode Switcher */}
        {currentMode !== 'menu' && (
          <div className="hidden lg:flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200/60">
            <button
              onClick={() => { playTick(); onSelectMode('menu'); }}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-all text-slate-600 hover:text-slate-900"
            >
              All Disciplines
            </button>
            <button
              onClick={() => { playTick(); onSelectMode('fermi'); }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                currentMode === 'fermi'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🧮 Fermi Drills
            </button>
            <button
              onClick={() => { playTick(); onSelectMode('lateral'); }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                currentMode === 'lateral'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🧩 Lateral Conundrums
            </button>
            <button
              onClick={() => { playTick(); onSelectMode('architecture'); }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                currentMode === 'architecture'
                  ? 'bg-white text-amber-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ⚖️ Architecture Showdowns
            </button>
          </div>
        )}

        {/* Action Controls & Utilities */}
        <div className="flex items-center gap-2">
          {/* Workout Counter */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>{completedCount} Completed</span>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label={muted ? "Unmute sounds" : "Mute sounds"}
            title={muted ? "Audio Muted" : "Audio Enabled"}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Manifesto Modal Trigger */}
          <button
            onClick={() => { playTick(); onOpenPhilosophy(); }}
            title="The Cognitive Atrophy Manifesto"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-slate-700" />
          </button>

          {/* Settings Trigger */}
          <button
            onClick={() => { playTick(); onOpenSettings(); }}
            title="Settings & Optional BYOK AI Key"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <Settings className="w-4 h-4 text-slate-700" />
          </button>

          {/* GitHub Link */}
          <a
            href="https://github.com/1997agarwal/BrainGym"
            target="_blank"
            rel="noopener noreferrer"
            title="View Source on GitHub"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-xs font-medium transition-colors"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            <span>Star</span>
          </a>
        </div>

      </div>
    </header>
  );
};
