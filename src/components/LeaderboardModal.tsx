import React, { useState, useEffect } from 'react';
import { getLeaderboard, LeaderboardEntry, UserProfile } from '../services/storage';
import { playTick } from '../utils/audio';
import { Trophy, Flame, X, Medal, Crown } from 'lucide-react';

interface LeaderboardModalProps {
  onClose: () => void;
  currentUser: UserProfile | null;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({ onClose, currentUser }) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    setEntries(getLeaderboard());
  }, [currentUser]);

  const userRank = entries.find(e => e.isCurrentPlayer);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-950/40 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border-2 border-slate-200 shadow-2xl relative space-y-6 max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={() => { playTick(); onClose(); }}
          className="absolute right-5 top-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-lg">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Global BrainGym Leaderboard</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase tracking-wider">
                Live
              </span>
            </div>
            <p className="text-xs text-slate-500 font-bold">
              Ranked by Brain Points (BP) earned through daily unassisted workouts
            </p>
          </div>
        </div>

        {/* Current User Highlight Banner */}
        {userRank && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center font-black text-lg">
                #{userRank.rank}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{userRank.avatar}</span>
                  <span className="font-black text-sm">{userRank.username} (You)</span>
                </div>
                <span className="text-[11px] text-indigo-100 font-bold">
                  Level {userRank.level} • {userRank.topic}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 font-black text-xs text-amber-300">
                <Flame className="w-4 h-4 fill-amber-300" />
                <span>{userRank.streak}d Streak</span>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-white/20 backdrop-blur-md font-mono font-black text-sm">
                {userRank.brainPoints} BP
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard Table List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {entries.map((player) => {
            const isTop1 = player.rank === 1;
            const isTop2 = player.rank === 2;
            const isTop3 = player.rank === 3;

            return (
              <div
                key={player.username}
                className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                  player.isCurrentPlayer
                    ? 'bg-indigo-50/80 border-2 border-indigo-500 shadow-sm ring-2 ring-indigo-400/20'
                    : 'bg-white border-slate-200/80 hover:bg-slate-50'
                }`}
              >
                {/* Left: Rank & Avatar & Name */}
                <div className="flex items-center gap-3">
                  <div className="w-8 text-center font-black text-sm flex items-center justify-center">
                    {isTop1 ? (
                      <Crown className="w-5 h-5 text-amber-500 fill-amber-500" />
                    ) : isTop2 ? (
                      <Medal className="w-5 h-5 text-slate-400" />
                    ) : isTop3 ? (
                      <Medal className="w-5 h-5 text-amber-700" />
                    ) : (
                      <span className="text-slate-400 font-mono">#{player.rank}</span>
                    )}
                  </div>

                  <div className="text-2xl">{player.avatar}</div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs text-slate-900">
                        {player.username}
                      </span>
                      {player.isCurrentPlayer && (
                        <span className="text-[9px] font-black px-2 py-0.2 rounded-full bg-indigo-600 text-white uppercase">
                          You
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold">
                      Lv {player.level} • {player.topic}
                    </span>
                  </div>
                </div>

                {/* Right: Streak & BP */}
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-orange-600">
                    <Flame className="w-3.5 h-3.5 fill-orange-500" />
                    <span>{player.streak}d</span>
                  </div>

                  <div className="px-3 py-1 rounded-xl bg-slate-100 font-mono font-black text-xs text-slate-800">
                    {player.brainPoints} BP
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Motivation */}
        <div className="pt-2 border-t border-slate-100 text-center text-xs text-slate-500 font-medium">
          🔥 Maintain your streak and score higher on hard levels to surge up the leaderboard!
        </div>

      </div>
    </div>
  );
};
