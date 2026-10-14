import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LevelMap } from './components/LevelMap';
import { ModeSelector } from './components/ModeSelector';
import { FermiArena } from './components/FermiArena';
import { LateralArena } from './components/LateralArena';
import { ArchitectureArena } from './components/ArchitectureArena';
import { QuickBlitzArena } from './components/QuickBlitzArena';
import { HallucinationHunterArena } from './components/HallucinationHunterArena';
import { MemoryFortressArena } from './components/MemoryFortressArena';
import { ScoreModal } from './components/ScoreModal';
import { PhilosophyModal } from './components/PhilosophyModal';
import { SettingsModal } from './components/SettingsModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { SignupModal } from './components/SignupModal';
import { GameLevel, FermiChallenge, LateralChallenge, ArchitectureChallenge } from './data/challenges';
import { FermiEvaluationResult, LateralFinalResult, ArchitectureEvaluationResult } from './services/evaluator';
import { getUserProfile, recordLevelCompletion, UserProfile, saveUserProfile, DAILY_WORKOUT_GOAL } from './services/storage';
import { playTick, playFanfare } from './utils/audio';
import { Brain, Flame, ArrowRight } from 'lucide-react';

export const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [currentMode, setCurrentMode] = useState<'map' | 'menu' | 'fermi' | 'lateral' | 'architecture' | 'blitz' | 'hunter' | 'memory'>('map');
  const [activeLevel, setActiveLevel] = useState<GameLevel | null>(null);

  // Modals
  const [showSignup, setShowSignup] = useState<boolean>(false);
  const [showLeaderboard, setShowLeaderboard] = useState<boolean>(false);
  const [showPhilosophy, setShowPhilosophy] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showGoalModal, setShowGoalModal] = useState<boolean>(false);

  const [activeScoreModal, setActiveScoreModal] = useState<{
    mode: 'fermi' | 'lateral' | 'architecture';
    result: FermiEvaluationResult | LateralFinalResult | ArchitectureEvaluationResult;
    title: string;
    stars: number;
  } | null>(null);

  // Load User Profile and handle Challenge Permalinks on Mount
  useEffect(() => {
    const profile = getUserProfile();
    if (!profile) {
      setShowSignup(true);
    } else {
      setCurrentUser(profile);
    }

    // Direct Challenge Permalink support (?mode=fermi / hunter / memory)
    const params = new URLSearchParams(window.location.search);
    const modeParam = params.get('mode');
    if (modeParam && ['fermi', 'lateral', 'architecture', 'blitz', 'hunter', 'memory'].includes(modeParam)) {
      setCurrentMode(modeParam as any);
    }
  }, []);

  const handleSignupComplete = (profile: UserProfile) => {
    setCurrentUser(profile);
    setShowSignup(false);
    setCurrentMode('map');
  };

  const handleSelectLevel = (level: GameLevel) => {
    setActiveLevel(level);
    if (level.discipline === 'fermi') {
      setCurrentMode('fermi');
    } else if (level.discipline === 'lateral') {
      setCurrentMode('lateral');
    } else if (level.discipline === 'architecture') {
      setCurrentMode('architecture');
    } else if (level.discipline === 'hunter') {
      setCurrentMode('hunter');
    } else if (level.discipline === 'memory') {
      setCurrentMode('memory');
    }
  };

  const handleFermiCompleted = (result: FermiEvaluationResult, challenge: FermiChallenge) => {
    const levelNum = activeLevel ? activeLevel.levelNumber : 1;
    const earnedBP = Math.max(50, result.totalScore);
    const { profile, starsAwarded, goalJustReached } = recordLevelCompletion(levelNum, result.totalScore, earnedBP);
    setCurrentUser({ ...profile });

    if (goalJustReached) {
      playFanfare();
      setShowGoalModal(true);
    }

    setActiveScoreModal({
      mode: 'fermi',
      result,
      title: challenge.title,
      stars: starsAwarded
    });
  };

  const handleLateralCompleted = (result: LateralFinalResult, challenge: LateralChallenge) => {
    const levelNum = activeLevel ? activeLevel.levelNumber : 2;
    const earnedBP = Math.max(50, result.totalScore);
    const { profile, starsAwarded, goalJustReached } = recordLevelCompletion(levelNum, result.totalScore, earnedBP);
    setCurrentUser({ ...profile });

    if (goalJustReached) {
      playFanfare();
      setShowGoalModal(true);
    }

    setActiveScoreModal({
      mode: 'lateral',
      result,
      title: challenge.title,
      stars: starsAwarded
    });
  };

  const handleArchitectureCompleted = (result: ArchitectureEvaluationResult, challenge: ArchitectureChallenge) => {
    const levelNum = activeLevel ? activeLevel.levelNumber : 5;
    const earnedBP = Math.max(50, result.totalScore);
    const { profile, starsAwarded, goalJustReached } = recordLevelCompletion(levelNum, result.totalScore, earnedBP);
    setCurrentUser({ ...profile });

    if (goalJustReached) {
      playFanfare();
      setShowGoalModal(true);
    }

    setActiveScoreModal({
      mode: 'architecture',
      result,
      title: challenge.title,
      stars: starsAwarded
    });
  };

  const handleBlitzFinished = (_score: number, earnedBP: number) => {
    if (currentUser) {
      const updated = { ...currentUser, brainPoints: currentUser.brainPoints + earnedBP };
      saveUserProfile(updated);
      setCurrentUser(updated);
    }
    setActiveLevel(null);
    setCurrentMode('map');
  };

  const handleHunterCompleted = (earnedBP: number, _title: string) => {
    if (currentUser) {
      if (activeLevel) {
        const { profile, goalJustReached } = recordLevelCompletion(activeLevel.levelNumber, 100, earnedBP);
        setCurrentUser({ ...profile });
        if (goalJustReached) {
          playFanfare();
          setShowGoalModal(true);
        }
      } else {
        const todayCount = (currentUser.todayWorkoutCount || 0) + 1;
        const updated = {
          ...currentUser,
          brainPoints: currentUser.brainPoints + earnedBP,
          todayWorkoutCount: todayCount
        };
        saveUserProfile(updated);
        setCurrentUser(updated);

        if (todayCount >= DAILY_WORKOUT_GOAL && (currentUser.todayWorkoutCount || 0) < DAILY_WORKOUT_GOAL) {
          playFanfare();
          setShowGoalModal(true);
        }
      }
    }
  };

  const handleMemoryCompleted = (earnedBP: number, _title: string) => {
    if (currentUser) {
      if (activeLevel) {
        const { profile, goalJustReached } = recordLevelCompletion(activeLevel.levelNumber, 100, earnedBP);
        setCurrentUser({ ...profile });
        if (goalJustReached) {
          playFanfare();
          setShowGoalModal(true);
        }
      } else {
        const todayCount = (currentUser.todayWorkoutCount || 0) + 1;
        const updated = {
          ...currentUser,
          brainPoints: currentUser.brainPoints + earnedBP,
          todayWorkoutCount: todayCount
        };
        saveUserProfile(updated);
        setCurrentUser(updated);

        if (todayCount >= DAILY_WORKOUT_GOAL && (currentUser.todayWorkoutCount || 0) < DAILY_WORKOUT_GOAL) {
          playFanfare();
          setShowGoalModal(true);
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 selection:bg-indigo-500 selection:text-white">
      
      {/* Sticky Navigation Header */}
      <Header
        currentMode={currentMode}
        onSelectMode={(mode) => {
          if (mode === 'map') setActiveLevel(null);
          setCurrentMode(mode);
        }}
        onOpenPhilosophy={() => setShowPhilosophy(true)}
        onOpenSettings={() => setShowSettings(true)}
        onOpenLeaderboard={() => setShowLeaderboard(true)}
        currentUser={currentUser}
      />

      {/* Main Interactive Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* View 1: Candy Crush Style Level Map */}
        {currentMode === 'map' && currentUser && (
          <LevelMap
            userProfile={currentUser}
            onSelectLevel={handleSelectLevel}
            onOpenLeaderboard={() => setShowLeaderboard(true)}
            onOpenBlitz={() => setCurrentMode('blitz')}
            onProfileUpdated={(updated) => setCurrentUser({ ...updated })}
          />
        )}

        {/* View 2: Free Arena Menu Hub */}
        {currentMode === 'menu' && (
          <ModeSelector
            onSelectMode={(mode) => {
              if (mode === 'blitz') setCurrentMode('blitz');
              else if (mode === 'fermi') setCurrentMode('fermi');
              else if (mode === 'lateral') setCurrentMode('lateral');
              else if (mode === 'architecture') setCurrentMode('architecture');
              else if (mode === 'hunter') setCurrentMode('hunter');
              else if (mode === 'memory') setCurrentMode('memory');
            }}
            onOpenPhilosophy={() => setShowPhilosophy(true)}
          />
        )}

        {/* View 3: 3-Minute Cognitive Blitz */}
        {currentMode === 'blitz' && (
          <QuickBlitzArena
            onBack={() => { setActiveLevel(null); setCurrentMode('map'); }}
            onFinishBlitz={handleBlitzFinished}
          />
        )}

        {/* View 4: Fermi Discipline */}
        {currentMode === 'fermi' && (
          <FermiArena
            onBack={() => { setActiveLevel(null); setCurrentMode('map'); }}
            onCompleted={handleFermiCompleted}
            challengeId={activeLevel?.challengeId}
            levelNumber={activeLevel?.levelNumber}
          />
        )}

        {/* View 5: Lateral Discipline */}
        {currentMode === 'lateral' && (
          <LateralArena
            onBack={() => { setActiveLevel(null); setCurrentMode('map'); }}
            onCompleted={handleLateralCompleted}
            challengeId={activeLevel?.challengeId}
            levelNumber={activeLevel?.levelNumber}
          />
        )}

        {/* View 6: Architecture Discipline */}
        {currentMode === 'architecture' && (
          <ArchitectureArena
            onBack={() => { setActiveLevel(null); setCurrentMode('map'); }}
            onCompleted={handleArchitectureCompleted}
            challengeId={activeLevel?.challengeId}
            levelNumber={activeLevel?.levelNumber}
          />
        )}

        {/* View 7: Hallucination Hunter */}
        {currentMode === 'hunter' && (
          <HallucinationHunterArena
            onBack={() => { setActiveLevel(null); setCurrentMode('map'); }}
            onCompleted={handleHunterCompleted}
            initialChallengeId={activeLevel?.challengeId}
            topic={currentUser?.preferredTopic}
          />
        )}

        {/* View 8: The Memory Fortress */}
        {currentMode === 'memory' && (
          <MemoryFortressArena
            onBack={() => { setActiveLevel(null); setCurrentMode('map'); }}
            onCompleted={handleMemoryCompleted}
            initialChallengeId={activeLevel?.challengeId}
            topic={currentUser?.preferredTopic}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white/70 py-8 mt-12 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-indigo-600" />
            <span className="font-bold text-slate-800">BrainGym</span>
            <span>— The daily resistance training arena against cognitive atrophy.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => { playTick(); setShowLeaderboard(true); }}
              className="hover:text-indigo-600 transition-colors font-bold"
            >
              Leaderboard
            </button>
            <span>•</span>
            <button
              onClick={() => { playTick(); setShowPhilosophy(true); }}
              className="hover:text-indigo-600 transition-colors font-bold"
            >
              The Manifesto
            </button>
            <span>•</span>
            <a
              href="https://github.com/1997agarwal/BrainGym"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors flex items-center gap-1 font-bold"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              <span>GitHub</span>
            </a>
            <span>•</span>
            <span>
              Crafted by <a href="https://github.com/1997agarwal" target="_blank" rel="noopener noreferrer" className="font-bold text-slate-700 hover:text-indigo-600">Harshit Agarwal</a>
            </span>
          </div>
        </div>
      </footer>

      {/* Onboarding Signup Gate Modal */}
      {showSignup && (
        <SignupModal onComplete={handleSignupComplete} />
      )}

      {/* Leaderboard Modal */}
      {showLeaderboard && (
        <LeaderboardModal
          onClose={() => setShowLeaderboard(false)}
          currentUser={currentUser}
        />
      )}

      {/* Philosophy Manifesto Modal */}
      {showPhilosophy && (
        <PhilosophyModal onClose={() => setShowPhilosophy(false)} />
      )}

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          onClose={() => setShowSettings(false)}
          onResetCompleted={() => {
            if (currentUser) {
              const reset = { ...currentUser, brainPoints: 100, unlockedLevel: 1, todayWorkoutCount: 0, levelScores: {} };
              saveUserProfile(reset);
              setCurrentUser(reset);
            }
          }}
        />
      )}

      {/* Level Score Modal */}
      {activeScoreModal && (
        <ScoreModal
          mode={activeScoreModal.mode}
          result={activeScoreModal.result}
          challengeTitle={activeScoreModal.title}
          onClose={() => {
            setActiveScoreModal(null);
            setActiveLevel(null);
            setCurrentMode('map');
          }}
          onNextChallenge={() => {
            setActiveScoreModal(null);
            setActiveLevel(null);
            setCurrentMode('map');
          }}
        />
      )}

      {/* 5-Drill Daily Workout Complete Accomplishment Modal */}
      {showGoalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-950/40 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border-4 border-amber-400 shadow-2xl space-y-6 text-center animate-scaleUp">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-emerald-500 text-white text-4xl flex items-center justify-center shadow-xl animate-bounce">
              🧠
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider">
                Daily Goal Complete!
              </span>
              <h2 className="text-2xl font-black text-slate-900">
                Cognitive Workout Finished!
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                You completed <strong>{DAILY_WORKOUT_GOAL} cognitive resistance drills</strong> today without delegating your thinking to an AI. Your mental modeling, order-of-magnitude intuition, and lateral deduction muscles were actively trained.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-around">
              <div className="text-center">
                <div className="text-xs text-slate-500 font-bold">Today's Drills</div>
                <div className="text-lg font-black text-slate-900">{DAILY_WORKOUT_GOAL} / {DAILY_WORKOUT_GOAL}</div>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div className="text-center">
                <div className="text-xs text-slate-500 font-bold">Daily Streak</div>
                <div className="text-lg font-black text-orange-600 flex items-center justify-center gap-1">
                  <Flame className="w-4 h-4 fill-orange-500" />
                  <span>{currentUser?.streakCount || 1} Days</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                playTick();
                setShowGoalModal(false);
              }}
              className="btn-game w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white font-black text-sm uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 hover:opacity-95"
            >
              <span>Keep Training or Explore Levels</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;
