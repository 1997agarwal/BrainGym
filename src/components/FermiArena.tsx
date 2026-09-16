import React, { useState } from 'react';
import { FERMI_CHALLENGES, FermiChallenge } from '../data/challenges';
import { evaluateFermi, FermiEvaluationResult } from '../services/evaluator';
import { playGavel, playTick } from '../utils/audio';
import { Calculator, Plus, Trash2, Lightbulb, CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react';

interface FermiArenaProps {
  onBack: () => void;
  onCompleted: (result: FermiEvaluationResult, challenge: FermiChallenge) => void;
}

export const FermiArena: React.FC<FermiArenaProps> = ({ onBack, onCompleted }) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const challenge = FERMI_CHALLENGES[selectedIdx];

  // User input states
  const [assumptions, setAssumptions] = useState<string[]>([
    'Base population: ~2,700,000 residents',
    'Average household size: ~2.5 people per home',
    'Estimated piano penetration: ~2% of households own a piano'
  ]);
  const [newAssumption, setNewAssumption] = useState<string>('');
  const [estimateValue, setEstimateValue] = useState<string>('');
  const [showHintIndex, setShowHintIndex] = useState<number>(-1);

  const addAssumption = () => {
    if (!newAssumption.trim()) return;
    playTick();
    setAssumptions([...assumptions, newAssumption.trim()]);
    setNewAssumption('');
  };

  const removeAssumption = (idx: number) => {
    playTick();
    setAssumptions(assumptions.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(estimateValue.replace(/,/g, ''));
    if (isNaN(num) || num <= 0) {
      alert('Please enter a valid positive numerical estimate.');
      return;
    }

    playGavel();
    const result = evaluateFermi(num, assumptions, challenge);
    onCompleted(result, challenge);
  };

  const handleNextChallenge = (idx: number) => {
    playTick();
    setSelectedIdx(idx);
    setEstimateValue('');
    setShowHintIndex(-1);
    // Initialize with starter assumption
    setAssumptions([
      'Step 1: Identify the base population or primary container volume',
      'Step 2: Estimate the frequency or density factor'
    ]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      
      {/* Top Header & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => { playTick(); onBack(); }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Disciplines</span>
        </button>

        {/* Challenge Switcher Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {FERMI_CHALLENGES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => handleNextChallenge(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedIdx === idx
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Drill #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Challenge Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider border border-emerald-100">
              {challenge.category}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
              Difficulty: {challenge.difficulty}
            </span>
          </div>
          <span className="text-xs text-slate-500 font-mono">
            Zero-Search Resistance Mode
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
          {challenge.prompt}
        </h2>

        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
          {challenge.context}
        </p>

        {/* Hint Disclosure Ladder */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <span>Progressive Clues ({challenge.hints.length} available)</span>
            </div>
            {showHintIndex < challenge.hints.length - 1 && (
              <button
                type="button"
                onClick={() => {
                  playTick();
                  setShowHintIndex(prev => prev + 1);
                }}
                className="text-xs text-amber-700 font-medium hover:underline flex items-center gap-1"
              >
                <span>Unlock Clue #{showHintIndex + 2}</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>

          {showHintIndex >= 0 && (
            <div className="mt-3 space-y-2">
              {challenge.hints.slice(0, showHintIndex + 1).map((hint, hIdx) => (
                <div
                  key={hIdx}
                  className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 text-xs text-amber-900 flex items-start gap-2 animate-fadeIn"
                >
                  <span className="font-bold">Clue #{hIdx + 1}:</span>
                  <span>{hint}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Structured Working Form */}
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Step 1: Assumptions Decomposition List */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-emerald-600" />
                <span>Step 1: Your Reasoning Chain & Assumptions</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                The AI Arbiter awards up to 30 points for transparent logical decomposition.
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 text-slate-600">
              {assumptions.length} steps logged
            </span>
          </div>

          {/* Assumption items */}
          <div className="space-y-2.5">
            {assumptions.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-800"
              >
                <div className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-emerald-600 mt-0.5">#{idx + 1}</span>
                  <span className="leading-relaxed">{item}</span>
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

          {/* Add assumption input */}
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
              placeholder="e.g. Household piano penetration is ~2% (1 in 50 homes)"
              className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
            <button
              type="button"
              onClick={addAssumption}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Step</span>
            </button>
          </div>
        </div>

        {/* Step 2: Final Estimation Value */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Step 2: Your Final Order-of-Magnitude Estimate
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Synthesize your steps into a single scalar value. Measured in <strong className="text-slate-700">{challenge.unit}</strong>.
            </p>
          </div>

          <div className="relative max-w-md">
            <input
              type="text"
              required
              value={estimateValue}
              onChange={(e) => setEstimateValue(e.target.value)}
              placeholder="e.g. 125 or 125000"
              className="w-full pl-4 pr-32 py-3.5 font-mono text-lg font-bold text-slate-900 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 pointer-events-none">
              {challenge.unit}
            </div>
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => { playTick(); onBack(); }}
            className="px-5 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Submit to AI Arbiter</span>
          </button>
        </div>

      </form>
    </div>
  );
};
