import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { FermiEvaluationResult, LateralFinalResult, ArchitectureEvaluationResult } from '../services/evaluator';
import { playFanfare, playChime, playTick } from '../utils/audio';
import { Trophy, Award, ArrowRight, Share2, Check, X } from 'lucide-react';

interface ScoreModalProps {
  mode: 'fermi' | 'lateral' | 'architecture';
  result: FermiEvaluationResult | LateralFinalResult | ArchitectureEvaluationResult;
  challengeTitle: string;
  onClose: () => void;
  onNextChallenge: () => void;
}

export const ScoreModal: React.FC<ScoreModalProps> = ({
  mode,
  result,
  challengeTitle,
  onClose,
  onNextChallenge
}) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    if (result.totalScore >= 75) {
      playFanfare();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      playChime();
    }
  }, [result.totalScore]);

  const handleCopyShare = () => {
    playTick();
    const shareText = `🧠 BrainGym Workout Completed!\nDiscipline: ${mode.toUpperCase()} — "${challengeTitle}"\nScore: ${result.totalScore}/100 [${result.grade}]\nTrain your mind daily: https://1997agarwal.github.io/BrainGym`;
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={() => { playTick(); onClose(); }}
          className="absolute right-5 top-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header Badge */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 mx-auto">
            <Trophy className="w-7 h-7" />
          </div>

          <div className="flex items-center justify-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Cognitive Arbiter Verdict
            </span>
          </div>

          <h2 className="text-2xl font-extrabold text-slate-900">
            {challengeTitle}
          </h2>
        </div>

        {/* Score Pill Card */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/80 text-center space-y-2">
          <div className="text-5xl font-black tracking-tight text-slate-900">
            {result.totalScore}<span className="text-2xl text-slate-400 font-semibold">/100</span>
          </div>
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 shadow-sm">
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
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-medium">
                    {res.comparisonText}
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                      <span className="text-[10px] uppercase font-bold text-emerald-700 block">Accuracy</span>
                      <span className="text-sm font-extrabold text-emerald-900">{res.accuracyScore}/50</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100">
                      <span className="text-[10px] uppercase font-bold text-indigo-700 block">Decomposition</span>
                      <span className="text-sm font-extrabold text-indigo-900">{res.decompositionScore}/30</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100">
                      <span className="text-[10px] uppercase font-bold text-amber-700 block">Sanity Check</span>
                      <span className="text-sm font-extrabold text-amber-900">{res.sanityScore}/20</span>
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
                  <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100">
                    <span className="text-[10px] uppercase font-bold text-indigo-700 block">Efficiency</span>
                    <span className="text-sm font-extrabold text-indigo-900">{res.deductionEfficiencyScore}/40</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                    <span className="text-[10px] uppercase font-bold text-emerald-700 block">Accuracy</span>
                    <span className="text-sm font-extrabold text-emerald-900">{res.accuracyScore}/35</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100">
                    <span className="text-[10px] uppercase font-bold text-amber-700 block">Coverage</span>
                    <span className="text-sm font-extrabold text-amber-900">{res.hypothesisCoverageScore}/25</span>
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
                    <span className="text-[9px] uppercase font-bold text-slate-500 block truncate">Constraints</span>
                    <span className="text-xs font-bold text-slate-800">{res.radarScores.constraintAdherence}/20</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[9px] uppercase font-bold text-slate-500 block truncate">Tradeoffs</span>
                    <span className="text-xs font-bold text-slate-800">{res.radarScores.tradeoffDepth}/20</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[9px] uppercase font-bold text-slate-500 block truncate">Failures</span>
                    <span className="text-xs font-bold text-slate-800">{res.radarScores.failureModeAnticipation}/20</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[9px] uppercase font-bold text-slate-500 block truncate">Ops Pragmatism</span>
                    <span className="text-xs font-bold text-slate-800">{res.radarScores.operationalPragmatism}/20</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[9px] uppercase font-bold text-slate-500 block truncate">Synthesis</span>
                    <span className="text-xs font-bold text-slate-800">{res.radarScores.synthesis}/20</span>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Pedagogical Critique */}
        <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100 text-xs text-slate-700 leading-relaxed space-y-1.5">
          <span className="font-bold text-indigo-900 block uppercase tracking-wider text-[10px]">
            Arbiter Analysis & Blind Spot:
          </span>
          <p>{result.critique}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <button
            onClick={handleCopyShare}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'Score Copied!' : 'Share Workout'}</span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => { playTick(); onClose(); }}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
            >
              Review
            </button>
            <button
              onClick={() => { playTick(); onNextChallenge(); }}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <span>Next Challenge</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
