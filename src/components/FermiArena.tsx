import React, { useState } from 'react';
import { FERMI_CHALLENGES, FermiChallenge } from '../data/challenges';
import { evaluateFermi, FermiEvaluationResult } from '../services/evaluator';
import { playGavel, playTick } from '../utils/audio';
import { Calculator, Plus, Trash2, Lightbulb, CheckCircle2, ChevronRight, ArrowLeft, Zap } from 'lucide-react';

interface FermiArenaProps {
  onBack: () => void;
  onCompleted: (result: FermiEvaluationResult, challenge: FermiChallenge) => void;
}

export const FermiArena: React.FC<FermiArenaProps> = ({ onBack, onCompleted }) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const challenge = FERMI_CHALLENGES[selectedIdx];

  const [assumptions, setAssumptions] = useState<string[]>([
    challenge.quickChips[0] || 'Base population: ~2.7M residents'
  ]);
  const [newAssumption, setNewAssumption] = useState<string>('');
  const [estimateValue, setEstimateValue] = useState<string>('');
  const [showHintIndex, setShowHintIndex] = useState<number>(-1);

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
    onCompleted(result, challenge);
  };

  const handleNextChallenge = (idx: number) => {
    playTick();
    setSelectedIdx(idx);
    setEstimateValue('');
    setShowHintIndex(-1);
    setAssumptions([FERMI_CHALLENGES[idx].quickChips[0] || 'Step 1: Identify base population']);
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
          <span>Back to Arena Hub</span>
        </button>

        {/* Challenge Switcher Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {FERMI_CHALLENGES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => handleNextChallenge(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                selectedIdx === idx
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Drill #{idx + 1}
            </button>
          ))}
        </div>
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

      {/* Interactive Working Stage */}
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Step 1: 1-Tap Quick Assumption Chips & Custom Step Logger */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-card space-y-5 bg-mesh-emerald">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-emerald-600" />
                <span>Step 1: Your Reasoning Chain & Assumptions</span>
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                The AI Arbiter awards up to 30 points for transparent logical decomposition.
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
              placeholder="Or type custom step: e.g. Piano tuning rate is ~0.8 tunings per household"
              className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="button"
              onClick={() => addAssumption()}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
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
                    ? 'bg-slate-900 text-white shadow-md ring-2 ring-emerald-500'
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
            <span>Submit to AI Arbiter</span>
          </button>
        </div>

      </form>
    </div>
  );
};
