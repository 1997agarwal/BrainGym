import React from 'react';
import { Calculator, Compass, Layers, ArrowRight, ShieldAlert, Terminal } from 'lucide-react';
import { playTick, playChime } from '../utils/audio';

interface ModeSelectorProps {
  onSelectMode: (mode: 'fermi' | 'lateral' | 'architecture') => void;
  onOpenPhilosophy: () => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ onSelectMode, onOpenPhilosophy }) => {
  return (
    <div className="space-y-12 py-6">
      
      {/* Hero Problem Statement & Mission Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-white to-slate-50 border border-slate-200/80 p-8 sm:p-12 shadow-card">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-amber-800 text-xs font-semibold">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
            <span>The AI Cognitive Atrophy Warning</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Stop delegating your thinking to AI. <span className="text-indigo-600">Train your mind daily.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            When calculators arrived, we stopped doing mental arithmetic. Today, as generative AI drafts our sentences and solves our problems, we risk losing the neural reflexes for first-principles deduction.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => { playChime(); onSelectMode('fermi'); }}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 group"
            >
              <span>Start Daily Workout</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => { playTick(); onOpenPhilosophy(); }}
              className="px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold text-sm border border-slate-200 transition-all flex items-center gap-2"
            >
              <span>Read the Manifesto</span>
            </button>
          </div>
        </div>

        {/* Decorative Grid Accent */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-[0.03] pointer-events-none bg-[radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:16px_16px]" />
      </div>

      {/* The 3 Core Disciplines Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Choose Your Mental Discipline</h2>
            <p className="text-xs text-slate-500 font-medium">Calibrated for deep cognitive activation and zero-flattery evaluation</p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
            3 Workouts Available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Mode 1: Fermi Speed Drills */}
          <div
            onClick={() => { playTick(); onSelectMode('fermi'); }}
            className="group relative bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-card-hover hover:border-emerald-300 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-200">
                <Calculator className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">
                  Quantitative Intuition
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1 group-hover:text-emerald-600 transition-colors">
                  Fermi Speed Drills
                </h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  Break down order-of-magnitude estimation challenges without search engines or calculators. Formulate assumptions and test logarithmic error margins.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-1.5">
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">Demographics</span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">Dimensional Math</span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">Bounds Checking</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-600 group-hover:text-emerald-700">
              <span>Enter Fermi Arena</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Mode 2: Lateral Thinking Conundrums */}
          <div
            onClick={() => { playTick(); onSelectMode('lateral'); }}
            className="group relative bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-card-hover hover:border-indigo-300 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-200">
                <Compass className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                  Divergent Deduction
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1 group-hover:text-indigo-600 transition-colors">
                  Lateral Conundrums
                </h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  Counter-intuitive mysteries where reality defies assumption. Ask targeted Yes/No questions to an AI Arbiter to narrow down the search space.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-1.5">
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">Assumption Shattering</span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">Yes/No/Irrelevant</span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">Deductive Agility</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-600 group-hover:text-indigo-700">
              <span>Enter Lateral Arena</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Mode 3: Architecture Trade-off Showdowns */}
          <div
            onClick={() => { playTick(); onSelectMode('architecture'); }}
            className="group relative bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-card-hover hover:border-amber-300 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-600 group-hover:text-white transition-all duration-200">
                <Layers className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">
                  Systems Synthesis
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1 group-hover:text-amber-600 transition-colors">
                  Architecture Showdowns
                </h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  High-stakes engineering dilemmas under severe real-world constraints (intermittent 3G, hot locks, packet loss). Defend your design trade-offs.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-1.5">
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">CAP & PACELC</span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">Failure Modes</span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">Operational Debt</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-amber-600 group-hover:text-amber-700">
              <span>Enter Showdown Arena</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </div>

      {/* Terminal CLI Callout Banner */}
      <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-elevation">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <Terminal className="w-4 h-4" />
            <span>Dual-Mode CLI Architecture</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold">
            Prefer keyboard-driven resistance training in your terminal?
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            BrainGym bundles an interactive local CLI engine so you can train your brain between commits without leaving your command line.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 font-mono text-xs text-emerald-400 select-all">
            npm run cli
          </div>
        </div>
      </div>

    </div>
  );
};
