import React, { useState, useEffect } from 'react';
import { Settings, Volume2, VolumeX, Key, Check, X, Shield, RefreshCcw } from 'lucide-react';
import { getAudioMuted, setAudioMuted, playChime, playGavel, playTick } from '../utils/audio';

interface SettingsModalProps {
  onClose: () => void;
  onResetCompleted: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose, onResetCompleted }) => {
  const [muted, setMuted] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [provider, setProvider] = useState<'gemini' | 'openai'>('gemini');
  const [savedStatus, setSavedStatus] = useState(false);

  useEffect(() => {
    setMuted(getAudioMuted());
    const storedKey = localStorage.getItem('braingym_byok_key') || '';
    const storedProvider = (localStorage.getItem('braingym_byok_provider') as 'gemini' | 'openai') || 'gemini';
    setApiKey(storedKey);
    setProvider(storedProvider);
  }, []);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    playTick();
    localStorage.setItem('braingym_byok_key', apiKey.trim());
    localStorage.setItem('braingym_byok_provider', provider);
    setSavedStatus(true);
    setTimeout(() => setSavedStatus(false), 2000);
  };

  const handleToggleSound = () => {
    const next = !muted;
    setMuted(next);
    setAudioMuted(next);
    if (!next) {
      playChime();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-950/40 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={() => { playTick(); onClose(); }}
          className="absolute right-5 top-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Arena Settings</h2>
            <p className="text-xs text-slate-500 font-medium">Configure sound, storage, and optional dynamic AI</p>
          </div>
        </div>

        {/* Sound Settings */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
              {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-indigo-600" />}
              <span>Procedural Web Audio FX</span>
            </div>
            <button
              onClick={handleToggleSound}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                muted
                  ? 'bg-slate-200 text-slate-600'
                  : 'bg-indigo-600 text-white shadow-sm'
              }`}
            >
              {muted ? 'Muted' : 'Active'}
            </button>
          </div>
          <p className="text-[11px] text-slate-500">
            Uses native browser oscillators to synthesize gavel strikes, chimes, and timer ticks with zero external mp3 files.
          </p>
          {!muted && (
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={playGavel}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
              >
                Test Gavel Strike
              </button>
              <button
                type="button"
                onClick={playChime}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
              >
                Test Chime
              </button>
            </div>
          )}
        </div>

        {/* BYOK Optional AI Key */}
        <form onSubmit={handleSaveSettings} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
              <Key className="w-4 h-4 text-emerald-600" />
              <span>Optional Bring-Your-Own-Key (BYOK)</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-200/70 px-2 py-0.5 rounded">
              100% Client-Side
            </span>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            BrainGym is 100% playable offline with built-in algorithmic judges. If you'd like live dynamic banter, you may enter a free Gemini or OpenAI key. Your key never leaves your browser.
          </p>

          <div className="space-y-2 pt-1">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setProvider('gemini')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  provider === 'gemini'
                    ? 'bg-white border-indigo-500 text-indigo-700 shadow-sm'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                Google Gemini API
              </button>
              <button
                type="button"
                onClick={() => setProvider('openai')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  provider === 'openai'
                    ? 'bg-white border-indigo-500 text-indigo-700 shadow-sm'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                OpenAI API
              </button>
            </div>

            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={provider === 'gemini' ? "AIzaSy..." : "sk-..."}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[10px] text-slate-400 flex items-center gap-1">
              <Shield className="w-3 h-3 text-emerald-600" />
              Stored exclusively in localStorage
            </span>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black flex items-center gap-1 shadow-sm transition-all"
            >
              {savedStatus ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : null}
              <span>{savedStatus ? 'Saved!' : 'Save Key'}</span>
            </button>
          </div>
        </form>

        {/* Clear Data Reset */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-500">
          <span>Reset workout history?</span>
          <button
            type="button"
            onClick={() => {
              if (confirm('Reset your completed workouts counter?')) {
                onResetCompleted();
                playTick();
              }
            }}
            className="text-xs text-rose-600 hover:underline flex items-center gap-1 font-medium"
          >
            <RefreshCcw className="w-3 h-3" />
            <span>Clear Counter</span>
          </button>
        </div>

      </div>
    </div>
  );
};
