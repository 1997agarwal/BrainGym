import React, { useState, useEffect } from 'react';
import { FERMI_CHALLENGES, FermiChallenge, getFermiChallenge } from '../data/challenges';
import { evaluateFermi, FermiEvaluationResult } from '../services/evaluator';
import { playGavel, playTick, playChime, playFanfare } from '../utils/audio';
import { Calculator, Plus, Trash2, Lightbulb, CheckCircle2, ChevronRight, ArrowLeft, Zap, RefreshCw, Trophy, BookOpen, AlertCircle } from 'lucide-react';

interface FermiArenaProps {
  onBack: () => void;
  onCompleted: (result: FermiEvaluationResult, challenge: FermiChallenge) => void;
  challengeId?: string;
  levelNumber?: number;
}

export const FermiArena: React.FC<FermiArenaProps> = ({
  onBack,
  onCompleted,
  challengeId,
  levelNumber
}) => {
  // Initialize challenge either by challengeId or default to index 0
  const [challenge, setChallenge] = useState<FermiChallenge>(() => getFermiChallenge(challengeId));

  const [assumptions, setAssumptions] = useState<string[]>([]);
  const [newAssumption, setNewAssumption] = useState<string>('');
  const [estimateValue, setEstimateValue] = useState<string>('');
  const [showHintIndex, setShowHintIndex] = useState<number>(-1);

  // Socratic Coach Interactive Review State
  const [evaluation, setEvaluation] = useState<FermiEvaluationResult | null>(null);

  // Sync challenge when challengeId changes
  useEffect(() => {
    if (challengeId) {
      const found = getFermiChallenge(challengeId);
      setChallenge(found);
      setAssumptions([found.quickChips[0] || 'Base scale estimation']);
      setEstimateValue('');
      setEvaluation(null);
      setShowHintIndex(-1);
    } else {
      setAssumptions([challenge.quickChips[0] || 'Base scale estimation']);
    }
  }, [challengeId]);

  const addAssumption = (text?: string) => {
    const val = (text || newAssumption).trim();
    if (!val) return;
    playTick();
    if (!assumptions.includes(val)) {
      setAssumptions([...assumptions, val]);
    }
    if (!text) setNewAssumption('');
  };

  const removeAssumption = (idx: number) => {
    playTick();
    setAssumptions(assumptions.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(estimateValue.replace(/,/g, ''));
    if (isNaN(num) || num <= 0) {
      alert('Please enter or select a positive numerical estimate.');
      return;
    }

    playGavel();
    const result = evaluateFermi(num, assumptions, challenge);
    setEvaluation(result);

    if (result.totalScore >= 80) {
      playFanfare();
    } else {
      playChime();
    }
  };

  const handleRefineAndRetry = () => {
    playTick();
    // Keep user's existing inputs and assumptions so they can adjust their mental model
    setEvaluation(null);
  };

  const handleAcceptAndFinish = () => {
    if (!evaluation) return;
    playTick();
    onCompleted(evaluation, challenge);
  };

  const handleNextChallenge = (c: FermiChallenge) => {
    playTick();
    setChallenge(c);
    setEstimateValue('');
    setShowHintIndex(-1);
    setEvaluation(null);
    setAssumptions([c.quickChips[0] || 'Step 1: Identify base parameters']);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 animate-fadeIn">
      
      {/* Top Header & Breadcrumb Nav */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          onClick={() => { playTick(); onBack(); }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Levels Map</span>
        </button>

        {/* Challenge Switcher Pills (If free browsing) */}
        {!levelNumber && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {FERMI_CHALLENGES.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleNextChallenge(item)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                  challenge.id === item.id
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Drill #{idx + 1}
              </button>
            ))}
          </div>
        )}

        {levelNumber && (
          <div className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-black flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5 text-emerald-600" />
            <span>Level {levelNumber}: {challenge.title}</span>
          </div>
        )}
      </div>

      {/* Radiant Challenge Card */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-wider">
              {challenge.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-950/40 text-[10px] font-black uppercase tracking-wider">
              Difficulty: {challenge.difficulty}
            </span>
          </div>
          <span className="text-[11px] font-mono text-emerald-200 font-bold">
            Zero-Search Resistance Mode
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black leading-snug tracking-tight">
          {challenge.prompt}
        </h2>

        <p className="mt-2 text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed max-w-2xl">
          {challenge.context}
        </p>

        {/* Hints Reveal */}
        <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-white/90">
            <Lightbulb className="w-4 h-4 text-amber-300" />
            <span>Progressive Clues ({challenge.hints.length} available)</span>
          </div>
          {showHintIndex < challenge.hints.length - 1 && (
            <button
              type="button"
              onClick={() => {
                playTick();
                setShowHintIndex(prev => prev + 1);
              }}
              className="text-xs text-amber-200 font-bold hover:underline flex items-center gap-1"
            >
              <span>Reveal Clue #{showHintIndex + 2}</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          )}
        </div>

        {showHintIndex >= 0 && (
          <div className="mt-3 space-y-2">
            {challenge.hints.slice(0, showHintIndex + 1).map((hint, hIdx) => (
              <div
                key={hIdx}
                className="p-3 rounded-2xl bg-white/15 backdrop-blur-md text-xs text-white flex items-start gap-2 animate-fadeIn"
              >
                <span className="font-black text-amber-300">Clue #{hIdx + 1}:</span>
                <span>{hint}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Socratic Coach Interactive Review Panel (Renders on submit instead of ending) */}
      {evaluation && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-300/80 shadow-card space-y-6 bg-gradient-to-b from-emerald-50/60 to-white animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-600 text-white">
                Socratic AI Brain Coach Review
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                {evaluation.grade}
              </h3>
              <p className="text-xs text-slate-500 font-bold">
                {evaluation.comparisonText}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-3xl font-black text-emerald-600">
                  {evaluation.totalScore}
                </span>
                <span className="text-xs font-bold text-slate-400">/100</span>
                <div className="text-[10px] font-black uppercase text-slate-500">
                  Brain Score
                </div>
              </div>
            </div>
          </div>

          {/* Socratic Diagnosis & Why It Happened */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-wider">
              <AlertCircle className="w-4 h-4 text-emerald-600" />
              <span>Cognitive Diagnosis: Why This Happened</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {evaluation.socraticDiagnosis}
            </p>
          </div>

          {/* First-Principles Mental Model */}
          <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-indigo-900 uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>First-Principles Mental Model</span>
            </div>
            <p className="text-xs text-indigo-950 font-bold leading-relaxed">
              {evaluation.mentalModel}
            </p>
          </div>

          {/* Corrective Guidance */}
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-amber-900 uppercase tracking-wider">
              <Zap className="w-4 h-4 text-amber-600" />
              <span>Coach's Actionable Guidance</span>
            </div>
            <p className="text-xs text-amber-950 font-medium leading-relaxed">
              {evaluation.correctiveGuidance}
            </p>
          </div>

          {/* Socratic Interactive Choice: Refine & Retry OR Progress */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
            {evaluation.canRetry && (
              <button
                type="button"
                onClick={handleRefineAndRetry}
                className="btn-game w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
              >
                <RefreshCw className="w-4 h-4 text-white" />
                <span>Refine Assumptions & Recalculate</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleAcceptAndFinish}
              className={`btn-game w-full sm:w-auto px-7 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg ${
                evaluation.totalScore >= 75
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>
                {evaluation.totalScore >= 75 ? 'Cognitive Mastery! Claim Points' : 'Accept Score & Progress'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Interactive Working Stage (Visible when refining or answering) */}
      {!evaluation && (
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Step 1: Assumptions Chain */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-card space-y-5 bg-mesh-emerald">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-emerald-600" />
                  <span>Step 1: Your Reasoning Chain & Assumptions</span>
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  The AI Coach analyzes your dimensional decomposition to pinpoint compounding errors.
                </p>
              </div>
              <span className="text-xs font-black px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                {assumptions.length} Steps
              </span>
            </div>

            {/* 1-Tap Quick Chips */}
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-900 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-emerald-600" />
                <span>1-Tap Suggested Assumptions:</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {challenge.quickChips.map((chip, idx) => {
                  const isAdded = assumptions.includes(chip);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (isAdded) {
                          setAssumptions(assumptions.filter(a => a !== chip));
                        } else {
                          addAssumption(chip);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        isAdded
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-white hover:bg-emerald-100 text-emerald-800 border border-emerald-300/80'
                      }`}
                    >
                      {isAdded ? '✓ Added' : `+ ${chip}`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Logged Assumptions */}
            <div className="space-y-2">
              {assumptions.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-slate-200 text-xs text-slate-800 shadow-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-black text-emerald-600 mt-0.5">#{idx + 1}</span>
                    <span className="font-medium leading-relaxed">{item}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeAssumption(idx)}
                    className="text-slate-400 hover:text-rose-500 p-1 transition-colors"
                    title="Remove step"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Custom Step Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newAssumption}
                onChange={(e) => setNewAssumption(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addAssumption();
                  }
                }}
                placeholder="Or type custom step: e.g. Base conversion is 1.5x throughput multiplier"
                className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="button"
                onClick={() => addAssumption()}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Step 2: Final Estimation Value with Quick Magnitude Dials */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-card space-y-4 bg-mesh-emerald">
            <div>
              <h3 className="text-base font-black text-slate-900">
                Step 2: Your Final Order-of-Magnitude Estimate
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Select an order of magnitude or type your exact synthesized number in <strong className="text-slate-800">{challenge.unit}</strong>.
              </p>
            </div>

            {/* Quick Magnitude Dials */}
            <div className="flex flex-wrap gap-2">
              {challenge.magnitudeButtons.map((val, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playTick();
                    setEstimateValue(val.toString());
                  }}
                  className={`px-3.5 py-2 rounded-xl font-mono text-xs font-black transition-all ${
                    estimateValue === val.toString()
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md ring-2 ring-emerald-400'
                      : 'bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700'
                  }`}
                >
                  ~{val.toLocaleString()} {challenge.unit}
                </button>
              ))}
            </div>

            <div className="relative max-w-md">
              <input
                type="text"
                required
                value={estimateValue}
                onChange={(e) => setEstimateValue(e.target.value)}
                placeholder="e.g. 125 or 125000"
                className="w-full pl-4 pr-32 py-3.5 font-mono text-lg font-black text-slate-900 rounded-2xl border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all bg-white"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-black text-slate-500 pointer-events-none">
                {challenge.unit}
              </div>
            </div>
          </div>

          {/* Submit Action */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => { playTick(); onBack(); }}
              className="px-5 py-3 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-game px-8 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-black shadow-lg flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Evaluate with AI Coach</span>
            </button>
          </div>

        </form>
      )}

    </div>
  );
};
