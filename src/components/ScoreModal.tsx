import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { FermiEvaluationResult, LateralFinalResult, ArchitectureEvaluationResult } from '../services/evaluator';
import { playFanfare, playChime, playTick } from '../utils/audio';
import { Trophy, Award, ArrowRight, Share2, Check, X, Star, Map } from 'lucide-react';

interface ScoreModalProps {
  mode: 'fermi' | 'lateral' | 'architecture';
  result: FermiEvaluationResult | LateralFinalResult | ArchitectureEvaluationResult;
  challengeTitle: string;
  stars?: number;
  onClose: () => void;
  onNextChallenge: () => void;
}

export const ScoreModal: React.FC<ScoreModalProps> = ({
  mode,
  result,
  challengeTitle,
  stars = 1,
  onClose,
  onNextChallenge
}) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    if (result.totalScore >= 75) {
      playFanfare();
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 }
      });
    } else {
      playChime();
    }
  }, [result.totalScore]);

  const handleCopyShare = () => {
    playTick();
    const starStr = '⭐'.repeat(stars);
    const challengeUrl = `https://1997agarwal.github.io/BrainGym?mode=${mode}`;
    const shareText = `🧠 BrainGym Workout Completed!\n${starStr} Score: ${result.totalScore}/100 [${result.grade}]\nDiscipline: ${mode.toUpperCase()} — "${challengeTitle}"\nCan you beat my score? Take the challenge: ${challengeUrl}`;
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-950/40 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border-2 border-slate-200 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={() => { playTick(); onClose(); }}
          className="absolute right-5 top-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header Badge */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-400 via-pink-500 to-indigo-600 text-white shadow-xl mx-auto transform -rotate-3">
            <Trophy className="w-8 h-8" />
          </div>

          <div className="flex items-center justify-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-indigo-600">
              Cognitive Arbiter Verdict
            </span>
          </div>

          <h2 className="text-2xl font-black text-slate-900">
            {challengeTitle}
          </h2>
        </div>

        {/* Star Rating & Score Pill */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-50 to-indigo-50/60 border border-slate-200/80 text-center space-y-3 shadow-inner">
          {/* 3 Stars Visual */}
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-8 h-8 transition-transform duration-300 ${
                  s <= stars
                    ? 'text-amber-400 fill-amber-400 scale-110 drop-shadow-md'
                    : 'text-slate-200 fill-slate-200'
                }`}
              />
            ))}
          </div>

          <div className="text-5xl font-black tracking-tight text-slate-900">
            {result.totalScore}<span className="text-2xl text-slate-400 font-semibold">/100</span>
          </div>
          
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-black text-slate-800 shadow-sm">
            <Award className="w-3.5 h-3.5 text-indigo-600" />
            <span>{result.grade}</span>
          </div>
        </div>

        {/* Specific Discipline Breakdown */}
        {mode === 'fermi' && (
          <div className="space-y-3 text-xs">
            {(() => {
              const res = result as FermiEvaluationResult;
              return (
                <>
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 font-bold">
                    {res.comparisonText}
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200">
                      <span className="text-[10px] uppercase font-black text-emerald-700 block">Accuracy</span>
                      <span className="text-base font-black text-emerald-900">{res.accuracyScore}/50</span>
                    </div>
                    <div className="p-2.5 rounded-2xl bg-indigo-50 border border-indigo-200">
                      <span className="text-[10px] uppercase font-black text-indigo-700 block">Decomposition</span>
                      <span className="text-base font-black text-indigo-900">{res.decompositionScore}/30</span>
                    </div>
                    <div className="p-2.5 rounded-2xl bg-amber-50 border border-amber-200">
                      <span className="text-[10px] uppercase font-black text-amber-700 block">Sanity Check</span>
                      <span className="text-base font-black text-amber-900">{res.sanityScore}/20</span>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {mode === 'lateral' && (
          <div className="space-y-3 text-xs">
            {(() => {
              const res = result as LateralFinalResult;
              return (
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-2xl bg-indigo-50 border border-indigo-200">
                    <span className="text-[10px] uppercase font-black text-indigo-700 block">Efficiency</span>
                    <span className="text-base font-black text-indigo-900">{res.deductionEfficiencyScore}/40</span>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200">
                    <span className="text-[10px] uppercase font-black text-emerald-700 block">Accuracy</span>
                    <span className="text-base font-black text-emerald-900">{res.accuracyScore}/35</span>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-amber-50 border border-amber-200">
                    <span className="text-[10px] uppercase font-black text-amber-700 block">Coverage</span>
                    <span className="text-base font-black text-amber-900">{res.hypothesisCoverageScore}/25</span>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {mode === 'architecture' && (
          <div className="space-y-3 text-xs">
            {(() => {
              const res = result as ArchitectureEvaluationResult;
              return (
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[9px] uppercase font-black text-slate-500 block truncate">Constraints</span>
                    <span className="text-xs font-black text-slate-800">{res.radarScores.constraintAdherence}/20</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[9px] uppercase font-black text-slate-500 block truncate">Tradeoffs</span>
                    <span className="text-xs font-black text-slate-800">{res.radarScores.tradeoffDepth}/20</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[9px] uppercase font-black text-slate-500 block truncate">Failures</span>
                    <span className="text-xs font-black text-slate-800">{res.radarScores.failureModeAnticipation}/20</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[9px] uppercase font-black text-slate-500 block truncate">Ops Pragmatism</span>
                    <span className="text-xs font-black text-slate-800">{res.radarScores.operationalPragmatism}/20</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[9px] uppercase font-black text-slate-500 block truncate">Synthesis</span>
                    <span className="text-xs font-black text-slate-800">{res.radarScores.synthesis}/20</span>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Pedagogical Critique & Socratic Mental Model */}
        <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 text-xs text-slate-700 leading-relaxed space-y-2">
          <div>
            <span className="font-black text-indigo-900 block uppercase tracking-wider text-[10px]">
              Socratic Coach Diagnosis:
            </span>
            <p className="font-medium text-slate-800 mt-0.5">{result.socraticDiagnosis || result.critique}</p>
          </div>
          {result.mentalModel && (
            <div className="pt-2 border-t border-indigo-200/60">
              <span className="font-black text-indigo-900 block uppercase tracking-wider text-[10px]">
                First-Principles Mental Model:
              </span>
              <p className="font-bold text-indigo-950 mt-0.5">{result.mentalModel}</p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <button
            onClick={handleCopyShare}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'Score Copied!' : 'Share Workout'}</span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => { playTick(); onClose(); }}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
            >
              Review
            </button>
            <button
              onClick={() => { playTick(); onNextChallenge(); }}
              className="btn-game flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-500 hover:from-indigo-500 hover:to-pink-600 text-white text-xs font-black shadow-md transition-all flex items-center justify-center gap-1.5 uppercase tracking-wider"
            >
              <Map className="w-3.5 h-3.5" />
              <span>Back to Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
