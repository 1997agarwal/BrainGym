import React, { useState } from 'react';
import { UserProfile, saveUserProfile, TOPIC_OPTIONS, AVATAR_OPTIONS } from '../services/storage';
import { playFanfare, playTick } from '../utils/audio';
import { Trophy, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface SignupModalProps {
  onComplete: (profile: UserProfile) => void;
}

export const SignupModal: React.FC<SignupModalProps> = ({ onComplete }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [avatar, setAvatar] = useState('🧠');
  const [topic, setTopic] = useState('tech');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = username.trim();
    if (!cleanName) {
      alert('Please choose a username to claim your spot on the leaderboard!');
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    const newProfile: UserProfile = {
      username: cleanName,
      email: email.trim() || undefined,
      avatar,
      preferredTopic: topic,
      brainPoints: 100, // Starter bonus
      streakCount: 1,
      lastPlayedDate: today,
      todayWorkoutCount: 0,
      unlockedLevel: 1,
      levelScores: {}
    };

    saveUserProfile(newProfile);
    playFanfare();
    onComplete(newProfile);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-10 border-2 border-indigo-200 shadow-2xl relative space-y-6">
        
        {/* Header with Trophy & Callout */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white shadow-xl mx-auto transform -rotate-3 hover:rotate-0 transition-transform">
            <Trophy className="w-8 h-8" />
          </div>

          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
            <span>Join the Daily Cognitive Resistance</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Claim Your Athlete Handle
          </h2>
          <p className="text-xs text-slate-500 font-medium max-w-sm mx-auto">
            Give your name so you can climb the global leaderboard and maintain your daily mental workout streak.
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Avatar Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
              Choose Your Brain Avatar:
            </label>
            <div className="flex items-center justify-center gap-2">
              {AVATAR_OPTIONS.map((em) => (
                <button
                  key={em}
                  type="button"
                  onClick={() => { playTick(); setAvatar(em); }}
                  className={`w-10 h-10 rounded-2xl text-xl flex items-center justify-center transition-all ${
                    avatar === em
                      ? 'bg-indigo-600 text-white shadow-md scale-110 ring-2 ring-indigo-400'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          {/* Username Input */}
          <div className="space-y-1">
            <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
              Username <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={20}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. NeoMind, Athena_99, LogicBeast"
              className="w-full px-4 py-3 text-sm font-bold rounded-2xl border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 bg-white"
            />
          </div>

          {/* Optional Email */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-slate-700">
                Email Address
              </label>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Optional</span>
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="For weekly workout digests & streak alerts"
              className="w-full px-4 py-2.5 text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 bg-white"
            />
          </div>

          {/* Preferred Topic Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
              Favorite Workout Track:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TOPIC_OPTIONS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => { playTick(); setTopic(t.id); }}
                  className={`p-2.5 rounded-2xl text-left text-xs font-bold transition-all border ${
                    topic === t.id
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-900 shadow-sm ring-1 ring-indigo-400'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="font-black">{t.label}</div>
                  <div className="text-[10px] text-slate-500 font-normal truncate">{t.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Privacy & Anti-Atrophy Promise */}
          <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Zero trackers. Profile stored locally in browser to log your leaderboard position.</span>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            className="btn-game w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:from-indigo-500 hover:to-pink-600 text-white font-black text-sm uppercase tracking-wider shadow-xl flex items-center justify-center gap-2"
          >
            <span>Enter BrainGym & Claim +100 BP</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
