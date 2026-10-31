import React, { useState } from 'react';
import { getLevelsForTopic, GameLevel } from '../data/challenges';
import { UserProfile, TOPIC_OPTIONS, updateUserTopic, DAILY_WORKOUT_GOAL } from '../services/storage';
import { playTick, playChime } from '../utils/audio';
import { Lock, Star, Calculator, Compass, Layers, Zap, Trophy, Play, Check, Flame, Award, ShieldAlert, Brain } from 'lucide-react';

interface LevelMapProps {
  userProfile: UserProfile;
  onSelectLevel: (level: GameLevel) => void;
  onOpenLeaderboard: () => void;
  onOpenBlitz: () => void;
  onProfileUpdated?: (updated: UserProfile) => void;
}

export const LevelMap: React.FC<LevelMapProps> = ({
  userProfile,
  onSelectLevel,
  onOpenLeaderboard,
  onOpenBlitz,
  onProfileUpdated
}) => {
  // Fall back to a visible topic if a saved preference is no longer offered (e.g. 'tech', 'space').
  const savedTopic = userProfile.preferredTopic;
  const [activeTopic, setActiveTopic] = useState<string>(
    TOPIC_OPTIONS.some(t => t.id === savedTopic) ? savedTopic : 'everyday'
  );

  // Levels for the active topic only
  const levels = getLevelsForTopic(activeTopic);
  const unlockedMax = userProfile.unlockedLevel || 1;

  const handleTopicChange = (newTopic: string) => {
    playTick();
    setActiveTopic(newTopic);
    const updated = updateUserTopic(newTopic);
    if (updated && onProfileUpdated) {
      onProfileUpdated(updated);
    }
  };

  // Group levels by world
  const worlds = [
    {
      worldNumber: 1,
      name: 'World 1: The Synaptic Spark',
      subtitle: 'Warm-ups & Cognitive Confidence Building',
      color: 'from-emerald-500 via-teal-500 to-cyan-600',
      badge: 'Confidence Phase',
      levels: levels.filter(l => l.worldNumber === 1)
    },
    {
      worldNumber: 2,
      name: 'World 2: Divergent Labyrinth',
      subtitle: 'Lateral Intuition & Assumption Shattering',
      color: 'from-indigo-600 via-purple-600 to-pink-500',
      badge: 'Agility Phase',
      levels: levels.filter(l => l.worldNumber === 2)
    },
    {
      worldNumber: 3,
      name: 'World 3: Citadel of Systems',
      subtitle: 'High-Stakes Architecture & Thermodynamics',
      color: 'from-amber-500 via-orange-500 to-rose-600',
      badge: 'Mastery Phase',
      levels: levels.filter(l => l.worldNumber === 3)
    }
  ];

  // Horizontal zigzag offsets for Candy Crush winding road effect
  const getOffsetClass = (index: number) => {
    const pattern = ['translate-x-0', 'translate-x-12 sm:translate-x-20', 'translate-x-0', '-translate-x-12 sm:-translate-x-20'];
    return pattern[index % pattern.length];
  };

  const todayCount = userProfile.todayWorkoutCount || 0;
  const isDailyGoalMet = todayCount >= DAILY_WORKOUT_GOAL;
  const workoutProgressPct = Math.min(100, Math.round((todayCount / DAILY_WORKOUT_GOAL) * 100));

  return (
    <div className="max-w-3xl mx-auto space-y-10 py-6 animate-fadeIn">
      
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
              Current Level: {unlockedMax} of {levels.length} • {userProfile.streakCount} Day Streak 🔥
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

      {/* Daily 5-Drill Mental Workout Progress Bar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-slate-50 via-indigo-50/40 to-amber-50/50">
        <div className="flex items-center gap-3.5 w-full sm:w-auto">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${
            isDailyGoalMet ? 'bg-amber-400 text-amber-950 animate-bounce' : 'bg-indigo-600 text-white'
          }`}>
            {isDailyGoalMet ? <Award className="w-6 h-6" /> : <Flame className="w-6 h-6" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-black text-slate-900">
                Today's Brain Workout:
              </span>
              <span className={`text-xs font-black px-2 py-0.5 rounded-full ${
                isDailyGoalMet ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-100 text-indigo-800'
              }`}>
                {todayCount} / {DAILY_WORKOUT_GOAL} Drills
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              {isDailyGoalMet
                ? '🎉 Daily Cognitive Workout Goal Reached! Brain resistance exercised!'
                : 'Complete 5 daily thinking drills to protect against cognitive atrophy.'}
            </p>
          </div>
        </div>

        <div className="w-full sm:w-48 space-y-1.5">
          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden p-0.5">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                isDailyGoalMet ? 'bg-gradient-to-r from-amber-400 to-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-pink-500'
              }`}
              style={{ width: `${workoutProgressPct}%` }}
            />
          </div>
          <div className="text-[10px] font-bold text-slate-400 text-right">
            {workoutProgressPct}% Daily Goal
          </div>
        </div>
      </div>

      {/* Dynamic Category Switcher Tabs */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
            <span>Choose Your Cognitive Domain:</span>
          </h3>
          <span className="text-[11px] font-bold text-indigo-600">
            {levels.length} {levels.length === 1 ? 'Level' : 'Levels'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {TOPIC_OPTIONS.map((topic) => {
            const isSelected = activeTopic.toLowerCase() === topic.id.toLowerCase();
            
            // Bright, dopamine-rich themes per category
            let activeColorClass = 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg ring-2 ring-indigo-300 transform -translate-y-1';
            let inactiveHover = 'hover:bg-indigo-50 hover:border-indigo-300';
            
            if (topic.id === 'tech') {
              activeColorClass = 'bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 text-white shadow-xl ring-2 ring-cyan-300 transform -translate-y-1';
              inactiveHover = 'hover:bg-indigo-50 hover:border-indigo-300';
            } else if (topic.id === 'space') {
              activeColorClass = 'bg-gradient-to-tr from-fuchsia-600 via-pink-600 to-amber-400 text-white shadow-xl ring-2 ring-pink-300 transform -translate-y-1';
              inactiveHover = 'hover:bg-pink-50 hover:border-pink-300';
            } else if (topic.id === 'everyday') {
              activeColorClass = 'bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-xl ring-2 ring-emerald-300 transform -translate-y-1';
              inactiveHover = 'hover:bg-emerald-50 hover:border-emerald-300';
            } else if (topic.id === 'riddles') {
              activeColorClass = 'bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 text-white shadow-xl ring-2 ring-rose-300 transform -translate-y-1';
              inactiveHover = 'hover:bg-rose-50 hover:border-rose-300';
            } else if (topic.id === 'business') {
              activeColorClass = 'bg-gradient-to-tr from-amber-400 via-orange-500 to-rose-500 text-white shadow-xl ring-2 ring-amber-300 transform -translate-y-1';
              inactiveHover = 'hover:bg-amber-50 hover:border-amber-300';
            }

            return (
              <button
                key={topic.id}
                onClick={() => handleTopicChange(topic.id)}
                className={`px-3 py-3 rounded-2xl text-xs font-black transition-all duration-200 flex flex-col items-center justify-center gap-1.5 border-2 ${
                  isSelected
                    ? `${activeColorClass} border-transparent`
                    : `bg-white text-slate-700 border-slate-200 ${inactiveHover} hover:shadow-sm`
                }`}
              >
                <span className="text-base">{topic.label.split(' ')[0]}</span>
                <span className="text-[11px] font-black truncate max-w-full">
                  {topic.label.split(' ').slice(1).join(' ')}
                </span>
              </button>
            );
          })}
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
                        <div className="px-3 py-1 rounded-full bg-gradient-to-r from-violet-600 via-pink-500 to-amber-400 text-white font-black text-[10px] shadow-lg uppercase tracking-wider whitespace-nowrap ring-2 ring-white">
                          {userProfile.avatar} You Are Here
                        </div>
                        <div className="w-2.5 h-2.5 bg-pink-500 rotate-45 -mt-1 shadow-sm" />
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
                      <div className="absolute -top-2.5 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 text-white shadow-md flex items-center gap-1 ring-1 ring-white/40">
                        {level.discipline === 'fermi' && <Calculator className="w-2.5 h-2.5 text-emerald-300" />}
                        {level.discipline === 'lateral' && <Compass className="w-2.5 h-2.5 text-indigo-300" />}
                        {level.discipline === 'architecture' && <Layers className="w-2.5 h-2.5 text-amber-300" />}
                        {level.discipline === 'hunter' && <ShieldAlert className="w-2.5 h-2.5 text-pink-300" />}
                        {level.discipline === 'memory' && <Brain className="w-2.5 h-2.5 text-cyan-300" />}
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
