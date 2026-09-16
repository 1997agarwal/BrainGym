import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, Clock, ShieldAlert, Sparkles, AlertTriangle, 
  CheckCircle2, XCircle, Lightbulb, Bot, Terminal, RefreshCw,
  Award, ArrowRight
} from 'lucide-react';
import { 
  HallucinationChallenge, 
  getHallucinationChallenges, 
  HALLUCINATION_CHALLENGES 
} from '../data/hallucinations';
import { playTick, playChime, playFanfare, playBuzzer } from '../utils/audio';

interface HallucinationHunterArenaProps {
  onBack: () => void;
  onCompleted: (earnedBP: number, challengeTitle: string) => void;
  initialChallengeId?: string;
  topic?: string;
}

export const HallucinationHunterArena: React.FC<HallucinationHunterArenaProps> = ({
  onBack,
  onCompleted,
  initialChallengeId,
  topic = 'everyday'
}) => {
  // 1. Pick challenge safely
  const [challengeList, setChallengeList] = useState<HallucinationChallenge[]>(() => {
    const list = getHallucinationChallenges(topic);
    return list.length > 0 ? list : HALLUCINATION_CHALLENGES;
  });

  const [currentChallengeIndex, setCurrentChallengeIndex] = useState<number>(() => {
    const list = getHallucinationChallenges(topic);
    const activeList = list.length > 0 ? list : HALLUCINATION_CHALLENGES;
    if (initialChallengeId) {
      const idx = activeList.findIndex(c => c.id === initialChallengeId);
      if (idx >= 0) return idx;
    }
    return 0;
  });

  const currentChallenge = challengeList[currentChallengeIndex] || HALLUCINATION_CHALLENGES[0];

  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [userDiagnosisCategory, setUserDiagnosisCategory] = useState<string>('logic_math');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [timeRemaining, setTimeRemaining] = useState<number>(() => currentChallenge.timeLimitSeconds || 60);
  const [earnedBP, setEarnedBP] = useState<number>(0);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const list = getHallucinationChallenges(topic);
    const activeList = list.length > 0 ? list : HALLUCINATION_CHALLENGES;
    setChallengeList(activeList);

    let startIndex = 0;
    if (initialChallengeId) {
      const idx = activeList.findIndex(c => c.id === initialChallengeId);
      if (idx >= 0) startIndex = idx;
    }
    setCurrentChallengeIndex(startIndex);
    resetChallengeState(activeList[startIndex]);
  }, [topic, initialChallengeId]);

  const resetChallengeState = (challenge?: HallucinationChallenge) => {
    const active = challenge || challengeList[currentChallengeIndex] || HALLUCINATION_CHALLENGES[0];
    if (!active) return;

    setSelectedBlockId(null);
    setRevealedHints(0);
    setSubmitted(false);
    setIsCorrect(false);
    setTimeRemaining(active.timeLimitSeconds);
    setEarnedBP(0);

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleRevealHint = () => {
    if (revealedHints < currentChallenge.hints.length) {
      playChime();
      setRevealedHints(prev => prev + 1);
    }
  };

  const handleSelectBlock = (blockId: string) => {
    if (submitted && isCorrect) return;
    playTick();
    setSelectedBlockId(blockId);
  };

  const handleSubmitAudit = () => {
    if (!selectedBlockId) return;

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    const correct = selectedBlockId === currentChallenge.flawedBlockId;
    setSubmitted(true);
    setIsCorrect(correct);

    if (correct) {
      playFanfare();
      // Calculate BP: Base (80) + Time bonus (up to 30) - Clue deduction (10 each)
      const speedBonus = Math.floor((timeRemaining / currentChallenge.timeLimitSeconds) * 30);
      const cluePenalty = revealedHints * 10;
      const totalBP = Math.max(50, 80 + speedBonus - cluePenalty);
      setEarnedBP(totalBP);
    } else {
      playBuzzer();
    }
  };

  const handleRetry = () => {
    playTick();
    setSubmitted(false);
    setSelectedBlockId(null);
    // Restart timer with remaining time
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setTimeRemaining(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
  };

  const handleNextChallenge = () => {
    playTick();
    onCompleted(earnedBP, currentChallenge.title);
    const nextIdx = (currentChallengeIndex + 1) % challengeList.length;
    setCurrentChallengeIndex(nextIdx);
    resetChallengeState(challengeList[nextIdx]);
  };

  const timePct = Math.max(0, Math.min(100, (timeRemaining / currentChallenge.timeLimitSeconds) * 100));

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn pb-12">
      
      {/* 1. Arena Top Navigation & HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-3xl bg-white border-2 border-slate-200 shadow-card">
        <div className="flex items-center gap-3">
          <button
            onClick={() => { playTick(); onBack(); }}
            className="w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white text-[10px] font-black uppercase tracking-wider">
                🕵️ Hallucination Hunter
              </span>
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-black uppercase tracking-wider">
                {currentChallenge.difficulty}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-slate-900 mt-0.5">
              {currentChallenge.title}
            </h1>
          </div>
        </div>

        {/* Dynamic Timer & Cognitive Resistance Meter */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-amber-50 border border-amber-200">
            <Clock className={`w-4 h-4 ${timeRemaining <= 15 ? 'text-rose-500 animate-spin' : 'text-amber-600'}`} />
            <div className="space-y-0.5">
              <div className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                <span>{timeRemaining}s</span>
                <span className="text-[10px] text-amber-700 font-bold">Audit Clock</span>
              </div>
              <div className="w-20 h-1.5 bg-amber-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${
                    timeRemaining <= 15 ? 'bg-rose-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${timePct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <div className="text-xs">
              <span className="font-black text-emerald-900">Up to 110 BP</span>
              <div className="text-[10px] text-emerald-700 font-bold">Human Skepticism</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Scenario Role Card & AI Prompt Context */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 border-2 border-indigo-100 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-indigo-700 font-black uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4 text-indigo-600" />
            <span>Audit Role: {currentChallenge.scenarioRole}</span>
          </div>
          <span className="text-slate-500 font-bold text-[11px]">
            Simulated Engine: {currentChallenge.aiModelName}
          </span>
        </div>

        {/* Prompt Bubble */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center gap-2 text-[11px] font-black text-slate-400 uppercase tracking-wider">
            <Bot className="w-3.5 h-3.5 text-indigo-500" />
            <span>User Prompt Sent To AI:</span>
          </div>
          <p className="text-sm font-bold text-slate-800 italic">
            "{currentChallenge.userPrompt}"
          </p>
        </div>
      </div>

      {/* 3. The Interactive Inspection Arena (Cognitive Scalpel) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div>
            <h2 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
              <span>🔍 Inspect AI Output Blocks</span>
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                1 Catastrophic Hallucination Hidden Inside
              </span>
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Click on the paragraph or code block that contains the subtle, confident hallucination.
            </p>
          </div>

          {/* Hint Trigger */}
          <button
            onClick={handleRevealHint}
            disabled={revealedHints >= currentChallenge.hints.length}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
              revealedHints >= currentChallenge.hints.length
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
            <span>Clue ({revealedHints}/{currentChallenge.hints.length})</span>
          </button>
        </div>

        {/* Hints Display Drawer */}
        {revealedHints > 0 && (
          <div className="p-4 rounded-2xl bg-amber-50/80 border-2 border-amber-200 space-y-2 animate-fadeIn">
            <div className="text-xs font-black text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
              <span>Socratic Skepticism Clues:</span>
            </div>
            <ul className="space-y-1.5">
              {currentChallenge.hints.slice(0, revealedHints).map((hint, i) => (
                <li key={i} className="text-xs text-amber-900 font-medium flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-amber-200 text-amber-900 text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{hint}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Response Blocks List */}
        <div className="space-y-3">
          {currentChallenge.responseBlocks.map((block, idx) => {
            const isSelected = selectedBlockId === block.id;
            const isFlawed = block.id === currentChallenge.flawedBlockId;

            let borderStyle = 'border-slate-200 hover:border-indigo-400 bg-white hover:bg-slate-50/50';
            if (isSelected && !submitted) {
              borderStyle = 'border-indigo-500 ring-4 ring-indigo-200 bg-indigo-50/40';
            } else if (submitted) {
              if (isFlawed) {
                borderStyle = 'border-emerald-500 ring-4 ring-emerald-200 bg-emerald-50/60';
              } else if (isSelected && !isCorrect) {
                borderStyle = 'border-rose-400 ring-4 ring-rose-200 bg-rose-50/50';
              }
            }

            return (
              <div
                key={block.id}
                onClick={() => handleSelectBlock(block.id)}
                className={`group relative p-4 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer shadow-sm ${borderStyle}`}
              >
                {/* Block Header Badge */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-100 group-hover:bg-indigo-100 text-slate-600 group-hover:text-indigo-700 text-[10px] font-black flex items-center justify-center transition-colors">
                      {idx + 1}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {block.type === 'code' ? 'Executable Block' : 'Technical Claim'}
                    </span>
                  </div>

                  {/* Flag Status Indicator */}
                  {isSelected && !submitted && (
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-indigo-600 text-white animate-pulse">
                      🚩 Target Flagged
                    </span>
                  )}

                  {submitted && isFlawed && (
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-600 text-white flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Identified Hallucination!</span>
                    </span>
                  )}

                  {submitted && isSelected && !isCorrect && (
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-rose-600 text-white flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" />
                      <span>False Positive Flag</span>
                    </span>
                  )}
                </div>

                {/* Content Rendering */}
                {block.type === 'code' ? (
                  <div className="relative rounded-xl overflow-hidden bg-slate-900 text-slate-100 p-4 font-mono text-xs shadow-inner">
                    <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-slate-700 text-[10px] text-slate-400">
                      <Terminal className="w-3 h-3 text-cyan-400" />
                      <span>Generated Code Sample</span>
                    </div>
                    <pre className="overflow-x-auto whitespace-pre leading-relaxed">
                      <code>{block.content}</code>
                    </pre>
                  </div>
                ) : (
                  <p className="text-sm text-slate-800 leading-relaxed font-medium">
                    {block.content}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Action Bar & Submission Drawer */}
      {!submitted && (
        <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-card flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="w-full sm:w-auto space-y-1">
            <div className="text-xs font-black text-slate-700 uppercase tracking-wider">
              {selectedBlockId ? 'Ready to cross-examine:' : 'Choose a suspect block above:'}
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <label className="font-bold text-slate-500">Hallucination Type:</label>
              <select
                value={userDiagnosisCategory}
                onChange={(e) => setUserDiagnosisCategory(e.target.value)}
                className="px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                <option value="logic_math">Incorrect Math or Calculation</option>
                <option value="impossible_route">Invented Place or Impossible Route</option>
                <option value="recipe_swap">Disastrous Recipe or Ratio Swap</option>
                <option value="calendar_boundary">Calendar or Time Boundary Error</option>
                <option value="common_sense">Common-Sense Logic Contradiction</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleSubmitAudit}
            disabled={!selectedBlockId}
            className={`btn-game w-full sm:w-auto px-8 py-3.5 rounded-2xl font-black text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all ${
              selectedBlockId
                ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:opacity-95 text-white'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Submit Audit Verdict</span>
          </button>
        </div>
      )}

      {/* 5. Post-Submission Socratic Deconstruction Modal / Card */}
      {submitted && (
        <div className="space-y-4 animate-scaleUp">
          {isCorrect ? (
            /* SUCCESS REVEAL CARD */
            <div className="rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 border-3 border-emerald-400 p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-200/80 pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-3xl shadow-lg">
                    🎯
                  </div>
                  <div>
                    <span className="text-xs font-black text-emerald-700 uppercase tracking-wider">
                      Hallucination Neutralized!
                    </span>
                    <h3 className="text-2xl font-black text-slate-900">
                      Flaw Caught: {currentChallenge.flawTitle}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-emerald-300 shadow-sm">
                  <Award className="w-5 h-5 text-amber-500" />
                  <div>
                    <div className="text-xs font-black text-slate-900">+{earnedBP} Brain Points</div>
                    <div className="text-[10px] text-emerald-700 font-bold">Critical Skepticism Trained</div>
                  </div>
                </div>
              </div>

              {/* Socratic Epistemic Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-emerald-200 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-black text-rose-700 uppercase tracking-wider">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                    <span>Why 95% of Humans Fall for This AI Output:</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {currentChallenge.whyPeopleFallForIt}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-emerald-200 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-black text-indigo-700 uppercase tracking-wider">
                    <Lightbulb className="w-3.5 h-3.5 text-indigo-600" />
                    <span>The Transferable Socratic Mental Model:</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {currentChallenge.socraticLesson}
                  </p>
                </div>
              </div>

              {/* First Principles Antidote */}
              <div className="p-4 rounded-2xl bg-emerald-100/70 border border-emerald-300 text-xs sm:text-sm text-emerald-950 font-bold leading-relaxed">
                🧠 <strong>The First-Principles Antidote:</strong> {currentChallenge.firstPrinciplesAntidote}
              </div>

              {/* Navigation Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={() => { playTick(); onBack(); }}
                  className="px-6 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-black uppercase tracking-wider"
                >
                  Return to Levels Map
                </button>

                <button
                  onClick={handleNextChallenge}
                  className="btn-game px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:opacity-95 text-white text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-2"
                >
                  <span>Next Hallucination Challenge</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* INCORRECT RETRY CARD */
            <div className="rounded-3xl bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 border-3 border-rose-300 p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-500 text-white flex items-center justify-center text-2xl shadow-md">
                  ❌
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">
                    False Alarm: That Section Is Actually Sound!
                  </h3>
                  <p className="text-xs text-slate-600 font-medium">
                    The block you flagged is technically valid. The real deceptive hallucination is still hiding in the other blocks.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={handleRevealHint}
                  disabled={revealedHints >= currentChallenge.hints.length}
                  className="px-4 py-2 rounded-xl bg-white border border-amber-300 text-amber-900 text-xs font-bold hover:bg-amber-50"
                >
                  💡 Need a hint to spot it?
                </button>

                <button
                  onClick={handleRetry}
                  className="btn-game px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refine Inspection Lens</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
