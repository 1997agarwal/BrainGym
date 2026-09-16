import React from 'react';
import { GAME_LEVELS, GameLevel } from '../data/challenges';
import { UserProfile } from '../services/storage';
import { playTick, playChime } from '../utils/audio';
import { Lock, Star, Calculator, Compass, Layers, Zap, Trophy, Play, Check } from 'lucide-react';

interface LevelMapProps {
  userProfile: UserProfile;
  onSelectLevel: (level: GameLevel) => void;
  onOpenLeaderboard: () => void;
  onOpenBlitz: () => void;
}

export const LevelMap: React.FC<LevelMapProps> = ({
  userProfile,
  onSelectLevel,
  onOpenLeaderboard,
  onOpenBlitz
}) => {
  const unlockedMax = userProfile.unlockedLevel || 1;

  // Group levels by world
  const worlds = [
    {
      worldNumber: 1,
      name: 'World 1: The Synaptic Spark',
      subtitle: 'Warm-ups & Cognitive Confidence Building',
      color: 'from-emerald-500 via-teal-500 to-cyan-600',
      badge: 'Confidence Phase',
      levels: GAME_LEVELS.filter(l => l.worldNumber === 1)
    },
    {
      worldNumber: 2,
      name: 'World 2: Divergent Labyrinth',
      subtitle: 'Lateral Intuition & Assumption Shattering',
      color: 'from-indigo-600 via-purple-600 to-pink-500',
      badge: 'Agility Phase',
      levels: GAME_LEVELS.filter(l => l.worldNumber === 2)
    },
    {
      worldNumber: 3,
      name: 'World 3: Citadel of Systems',
      subtitle: 'High-Stakes Architecture & Thermodynamics',
      color: 'from-amber-500 via-orange-500 to-rose-600',
      badge: 'Mastery Phase',
      levels: GAME_LEVELS.filter(l => l.worldNumber === 3)
    }
  ];

  // Horizontal zigzag offsets for Candy Crush winding road effect
  const getOffsetClass = (index: number) => {
    const pattern = ['translate-x-0', 'translate-x-12 sm:translate-x-20', 'translate-x-0', '-translate-x-12 sm:-translate-x-20'];
    return pattern[index % pattern.length];
  };

  return (
    <div className="max-w-3xl mx-auto space-y-12 py-6 animate-fadeIn">
      
      {/* Top Welcome & Quick Actions Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-card flex flex-col sm:flex-row items-center justify-between gap-6 bg-mesh-violet">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-pink-500 text-white text-3xl flex items-center justify-center shadow-lg transform -rotate-3">
            {userProfile.avatar || '🧠'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Welcome back, {userProfile.username}!
              </h2>
            </div>
            <p className="text-xs text-slate-500 font-bold mt-0.5">
              Current Level: {unlockedMax} of {GAME_LEVELS.length} • {userProfile.streakCount} Day Streak 🔥
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => { playTick(); onOpenLeaderboard(); }}
            className="btn-game flex-1 sm:flex-none px-4 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md"
          >
            <Trophy className="w-4 h-4" />
            <span>Leaderboard</span>
          </button>
          <button
            onClick={() => { playChime(); onOpenBlitz(); }}
            className="btn-game flex-1 sm:flex-none px-4 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-pink-500 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md"
          >
            <Zap className="w-4 h-4" />
            <span>Quick Blitz</span>
          </button>
        </div>
      </div>

      {/* Candy Crush Worlds Progression Map */}
      <div className="space-y-14 relative">

        {worlds.map((world) => (
          <div key={world.worldNumber} className="space-y-8">
            
            {/* World Gate Header */}
            <div className={`p-5 sm:p-6 rounded-3xl bg-gradient-to-r ${world.color} text-white shadow-xl flex items-center justify-between`}>
              <div>
                <span className="px-3 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-wider">
                  {world.badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight mt-1">
                  {world.name}
                </h3>
                <p className="text-xs text-white/90 font-medium">
                  {world.subtitle}
                </p>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-black text-xl">
                W{world.worldNumber}
              </div>
            </div>

            {/* Winding Level Nodes Path */}
            <div className="flex flex-col items-center space-y-8 py-2 relative">
              
              {/* Connecting Path Line */}
              <div className="absolute top-4 bottom-4 w-2 bg-slate-200 rounded-full pointer-events-none -z-0" />

              {world.levels.map((level, idx) => {
                const isUnlocked = level.levelNumber <= unlockedMax;
                const isCurrent = level.levelNumber === unlockedMax;
                const record = userProfile.levelScores[level.levelNumber];
                const stars = record ? record.stars : 0;
                const isCompleted = record !== undefined;

                return (
                  <div
                    key={level.levelNumber}
                    className={`relative z-10 transition-transform duration-200 ${getOffsetClass(idx)}`}
                  >
                    {/* Current Player Avatar Indicator */}
                    {isCurrent && (
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce z-20 pointer-events-none">
                        <div className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white font-black text-[10px] shadow-md uppercase tracking-wider whitespace-nowrap">
                          {userProfile.avatar} You Are Here
                        </div>
                        <div className="w-2 h-2 bg-slate-900 rotate-45 -mt-1" />
                      </div>
                    )}

                    {/* Node Button */}
                    <button
                      disabled={!isUnlocked}
                      onClick={() => {
                        if (isUnlocked) {
                          playChime();
                          onSelectLevel(level);
                        }
                      }}
                      className={`group relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border-4 flex flex-col items-center justify-center transition-all ${
                        isCurrent
                          ? 'bg-gradient-to-tr from-amber-400 via-pink-500 to-indigo-600 border-white text-white shadow-2xl scale-110 ring-4 ring-indigo-400/40 animate-pulseGlow'
                          : isCompleted
                          ? 'bg-white border-amber-400 text-slate-800 shadow-lg hover:scale-105 hover:shadow-xl'
                          : isUnlocked
                          ? 'bg-white border-indigo-400 text-slate-800 shadow-md hover:scale-105'
                          : 'bg-slate-100 border-slate-300 text-slate-400 cursor-not-allowed opacity-60'
                      }`}
                    >
                      {/* Discipline Icon Pill */}
                      <div className="absolute -top-2.5 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-slate-900 text-white shadow-sm flex items-center gap-1">
                        {level.discipline === 'fermi' && <Calculator className="w-2.5 h-2.5 text-emerald-400" />}
                        {level.discipline === 'lateral' && <Compass className="w-2.5 h-2.5 text-indigo-400" />}
                        {level.discipline === 'architecture' && <Layers className="w-2.5 h-2.5 text-amber-400" />}
                        <span>Lv {level.levelNumber}</span>
                      </div>

                      {/* Main Node Content */}
                      {!isUnlocked ? (
                        <Lock className="w-6 h-6 text-slate-400 mt-1" />
                      ) : isCompleted ? (
                        <div className="flex flex-col items-center mt-1">
                          <Check className="w-6 h-6 text-emerald-600 stroke-[3]" />
                          <span className="text-[10px] font-black text-slate-600 mt-0.5">
                            {record.score}pts
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center mt-1">
                          <Play className="w-6 h-6 text-indigo-600 fill-indigo-600" />
                          <span className="text-[9px] font-black uppercase text-indigo-600 mt-0.5">
                            Play
                          </span>
                        </div>
                      )}

                      {/* Star Rating Underneath */}
                      {isUnlocked && (
                        <div className="absolute -bottom-3 flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-white border border-slate-200 shadow-sm">
                          {[1, 2, 3].map((starIdx) => (
                            <Star
                              key={starIdx}
                              className={`w-3 h-3 ${
                                starIdx <= stars
                                  ? 'text-amber-400 fill-amber-400'
                                  : 'text-slate-200 fill-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </button>

                    {/* Level Title & Difficulty Label */}
                    <div className="text-center mt-4 max-w-[130px] mx-auto pointer-events-none">
                      <div className="text-xs font-black text-slate-900 truncate">
                        {level.title}
                      </div>
                      <span className={`text-[9px] font-black uppercase px-2 py-0.2 rounded ${
                        level.difficultyBadge === 'Warmup'
                          ? 'bg-emerald-100 text-emerald-800'
                          : level.difficultyBadge === 'Standard'
                          ? 'bg-indigo-100 text-indigo-800'
                          : level.difficultyBadge === 'Hardcore'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}>
                        {level.difficultyBadge}
                      </span>
                    </div>

                  </div>
                );
              })}

            </div>
          </div>
        ))}

      </div>

    </div>
  );
};
