import React from 'react';
import { Calculator, Compass, Layers, ArrowRight, Zap, Terminal, ShieldAlert, Brain } from 'lucide-react';
import { playTick, playChime } from '../utils/audio';

interface ModeSelectorProps {
  onSelectMode: (mode: 'fermi' | 'lateral' | 'architecture' | 'blitz' | 'hunter' | 'memory') => void;
  onOpenPhilosophy: () => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ onSelectMode, onOpenPhilosophy }) => {
  return (
    <div className="space-y-10 py-4 animate-fadeIn">
      
      {/* 1. Quick Play Hero Banner: 3-MINUTE COGNITIVE BLITZ */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 p-7 sm:p-10 text-white shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-amber-200 text-xs font-black uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300 animate-pulse" />
            <span>Recommended Daily Workout</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            ⚡ 3-Minute Cognitive Blitz
          </h1>

          <p className="text-sm sm:text-base text-white/90 font-medium leading-relaxed">
            Short on time? Play 3 rapid-fire 60s rounds back-to-back: <strong>1 Fermi Drill</strong> + <strong>1 Lateral Riddle</strong> + <strong>1 Architecture Showdown</strong>. Earn massive Brain Points!
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => { playChime(); onSelectMode('blitz'); }}
              className="btn-game px-7 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm uppercase tracking-wider shadow-xl flex items-center gap-2"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>Start 3-Min Blitz Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => { playTick(); onOpenPhilosophy(); }}
              className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs backdrop-blur-md border border-white/20 transition-all"
            >
              Why BrainGym Matters
            </button>
          </div>
        </div>

        {/* Playful Floating Accents */}
        <div className="absolute -right-8 -bottom-10 w-64 h-64 rounded-full bg-pink-400/20 blur-3xl pointer-events-none" />
        <div className="absolute right-12 top-6 hidden lg:block text-8xl opacity-15 select-none font-mono">
          🧠⚡
        </div>
      </div>

      {/* 2. The 3 Mental Disciplines Grid */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Choose Your Mental Discipline</h2>
            <p className="text-xs text-slate-500 font-bold">Unassisted cognitive resistance against AI atrophy</p>
          </div>
          <span className="text-xs font-black px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase tracking-wider">
            Quick Game Modes
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Mode 1: Fermi Speed Drills */}
          <div
            onClick={() => { playTick(); onSelectMode('fermi'); }}
            className="group relative bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200 hover:border-emerald-400 shadow-card hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between overflow-hidden bg-mesh-emerald"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <Calculator className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                  ~2 Mins
                </span>
              </div>

              <div>
                <span className="text-[11px] font-black text-emerald-600 uppercase tracking-wider">
                  Quantitative Intuition
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-0.5 group-hover:text-emerald-600 transition-colors">
                  Fermi Speed Drills
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Rapid order-of-magnitude estimation without search engines. Tap quick assumption chips, test dimensional math, and beat the logarithmic arbiter!
                </p>
              </div>

              {/* Game Feature Tags */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">1-Tap Chips</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">Magnitude Dials</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">Factor Error</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-black text-emerald-600 group-hover:text-emerald-700">
              <span className="uppercase tracking-wider">Play Fermi Drill</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Mode 2: Lateral Thinking Conundrums */}
          <div
            onClick={() => { playTick(); onSelectMode('lateral'); }}
            className="group relative bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200 hover:border-indigo-400 shadow-card hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between overflow-hidden bg-mesh-violet"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <Compass className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 uppercase tracking-wider">
                  ~2 Mins
                </span>
              </div>

              <div>
                <span className="text-[11px] font-black text-indigo-600 uppercase tracking-wider">
                  Divergent Deduction
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-0.5 group-hover:text-indigo-600 transition-colors">
                  Lateral Conundrums
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Counter-intuitive mysteries. Tap pre-crafted Yes/No questions to eliminate invalid hypotheses or type your own to uncover the core plot twist!
                </p>
              </div>

              {/* Game Feature Tags */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">1-Tap Inquiries</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">YES / NO / IRRELEVANT</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">Hypothesis Radar</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-black text-indigo-600 group-hover:text-indigo-700">
              <span className="uppercase tracking-wider">Solve Conundrum</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Mode 3: Architecture Trade-off Showdowns */}
          <div
            onClick={() => { playTick(); onSelectMode('architecture'); }}
            className="group relative bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200 hover:border-amber-400 shadow-card hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between overflow-hidden bg-mesh-amber"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <Layers className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 uppercase tracking-wider">
                  ~3 Mins
                </span>
              </div>

              <div>
                <span className="text-[11px] font-black text-amber-600 uppercase tracking-wider">
                  Systems Synthesis
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-0.5 group-hover:text-amber-600 transition-colors">
                  Architecture Showdowns
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  High-stakes engineering dilemmas with brutal real-world constraints. Pick candidate architectures, defend trade-offs with 1-click chips, and face the 5-axis judge!
                </p>
              </div>

              {/* Game Feature Tags */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">3-Pattern Battle</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">Failure Stampedes</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">5-Axis Radar</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-black text-amber-600 group-hover:text-amber-700">
              <span className="uppercase tracking-wider">Enter Showdown</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Mode 4: The Hallucination Hunter */}
          <div
            onClick={() => { playTick(); onSelectMode('hunter'); }}
            className="group relative bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200 hover:border-fuchsia-400 shadow-card hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between overflow-hidden bg-gradient-to-b from-white via-fuchsia-50/20 to-white"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-fuchsia-600 via-pink-500 to-rose-500 text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <ShieldAlert className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-fuchsia-100 text-fuchsia-900 uppercase tracking-wider">
                  ~2 Mins
                </span>
              </div>

              <div>
                <span className="text-[11px] font-black text-fuchsia-600 uppercase tracking-wider">
                  Critical Skepticism
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-0.5 group-hover:text-fuchsia-600 transition-colors">
                  Hallucination Hunter
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Catch subtle, confident AI hallucinations hidden inside realistic code and technical explanations. Use the Cognitive Scalpel to deconstruct false premises!
                </p>
              </div>

              {/* Game Feature Tags */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-fuchsia-50 text-fuchsia-800 border border-fuchsia-200">Cognitive Scalpel</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-fuchsia-50 text-fuchsia-800 border border-fuchsia-200">Deconstruct LLMs</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-fuchsia-50 text-fuchsia-800 border border-fuchsia-200">Socratic Antidote</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-black text-fuchsia-600 group-hover:text-fuchsia-700">
              <span className="uppercase tracking-wider">Hunt Hallucinations</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Mode 5: The Memory Fortress */}
          <div
            onClick={() => { playTick(); onSelectMode('memory'); }}
            className="group relative bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200 hover:border-cyan-400 shadow-card hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between overflow-hidden bg-gradient-to-b from-white via-cyan-50/20 to-white"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 via-teal-500 to-indigo-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <Brain className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-cyan-100 text-cyan-900 uppercase tracking-wider">
                  ~2 Mins
                </span>
              </div>

              <div>
                <span className="text-[11px] font-black text-cyan-600 uppercase tracking-wider">
                  Working Memory & Loci
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-0.5 group-hover:text-cyan-600 transition-colors">
                  The Memory Fortress
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Combat digital amnesia! Flash-memorize spatial architecture grids and execution sequences. Train the hippocampus using ancient Method of Loci mnemonics.
                </p>
              </div>

              {/* Game Feature Tags */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-cyan-50 text-cyan-800 border border-cyan-200">4x4 Spatial Matrix</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-cyan-50 text-cyan-800 border border-cyan-200">Quantum Pipelines</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-cyan-50 text-cyan-800 border border-cyan-200">Memory Palaces</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-black text-cyan-600 group-hover:text-cyan-700">
              <span className="uppercase tracking-wider">Enter Fortress</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </div>

      {/* Terminal CLI Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl border border-white/20">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-black text-amber-300 uppercase tracking-wider">
            <Terminal className="w-4 h-4 text-amber-300" />
            <span>Terminal Workout Engine</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">
            Prefer keyboard-driven training in your developer terminal?
          </h3>
          <p className="text-xs text-white/90 max-w-xl">
            BrainGym is packaged with a local CLI engine for quick workouts between commits without opening a browser.
          </p>
        </div>

        <div className="px-4 py-2.5 rounded-xl bg-black/25 backdrop-blur-md border border-white/30 font-mono text-xs text-amber-300 font-bold select-all">
          npm run cli
        </div>
      </div>

    </div>
  );
};
