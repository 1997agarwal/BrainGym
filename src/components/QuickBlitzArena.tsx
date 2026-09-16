import React, { useState, useEffect } from 'react';
import { FERMI_CHALLENGES, LATERAL_CHALLENGES, ARCHITECTURE_CHALLENGES, FermiChallenge, LateralChallenge, ArchitectureChallenge } from '../data/challenges';
import { evaluateFermi, evaluateLateralQuestion, evaluateLateralHypothesis, evaluateArchitecture, FermiEvaluationResult, LateralFinalResult, ArchitectureEvaluationResult } from '../services/evaluator';
import { playChime, playGavel, playFanfare, playTick, playBuzzer } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Zap, Timer, ArrowRight, Trophy, Flame, RefreshCw, X } from 'lucide-react';

interface QuickBlitzArenaProps {
  onBack: () => void;
  onFinishBlitz: (totalScore: number, earnedBP: number) => void;
}

export const QuickBlitzArena: React.FC<QuickBlitzArenaProps> = ({ onBack, onFinishBlitz }) => {
  const [round, setRound] = useState<1 | 2 | 3 | 'summary'>(1);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);

  // Challenges for this blitz
  const [fermi] = useState<FermiChallenge>(FERMI_CHALLENGES[0]);
  const [lateral] = useState<LateralChallenge>(LATERAL_CHALLENGES[0]);
  const [arch] = useState<ArchitectureChallenge>(ARCHITECTURE_CHALLENGES[0]);

  // Round 1 (Fermi) State
  const [fermiAssumptions, setFermiAssumptions] = useState<string[]>([]);
  const [fermiEstimate, setFermiEstimate] = useState<string>('');
  const [fermiResult, setFermiResult] = useState<FermiEvaluationResult | null>(null);

  // Round 2 (Lateral) State
  const [lateralLog, setLateralLog] = useState<{ q: string; a: string; note: string }[]>([]);
  const [lateralHypothesis, setLateralHypothesis] = useState<string>('');
  const [lateralResult, setLateralResult] = useState<LateralFinalResult | null>(null);

  // Round 3 (Arch) State
  const [selectedArchId, setSelectedArchId] = useState<string>(arch.options[0].id);
  const [archPros, setArchPros] = useState<string[]>([]);
  const [archCons, setArchCons] = useState<string[]>([]);
  const [archResult, setArchResult] = useState<ArchitectureEvaluationResult | null>(null);

  // Timer tick
  useEffect(() => {
    if (!isTimerRunning || round === 'summary') return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          playBuzzer();
          handleNextRound();
          return 60;
        }
        if (prev <= 5) playTick();
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning, round]);

  const handleNextRound = () => {
    playGavel();
    if (round === 1) {
      const num = parseFloat(fermiEstimate.replace(/,/g, '')) || 50;
      const res = evaluateFermi(num, fermiAssumptions, fermi);
      setFermiResult(res);
      setRound(2);
      setTimeLeft(60);
    } else if (round === 2) {
      const hyp = lateralHypothesis || 'The parachute failed to open';
      const res = evaluateLateralHypothesis(hyp, lateralLog.length, lateral);
      setLateralResult(res);
      setRound(3);
      setTimeLeft(60);
    } else if (round === 3) {
      const currentOpt = arch.options.find(o => o.id === selectedArchId) || arch.options[0];
      const res = evaluateArchitecture(
        selectedArchId,
        'Rapid Blitz Trade-Off Defense',
        archPros.length > 0 ? archPros : [currentOpt.corePros[0] || 'Better flow'],
        archCons.length > 0 ? archCons : [currentOpt.coreCons[0] || 'Implementation overhead'],
        'Continuous crowd monitoring & buffer management',
        arch
      );
      setArchResult(res);
      setRound('summary');
      setIsTimerRunning(false);
      playFanfare();
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  const totalScore = Math.round(
    ((fermiResult?.totalScore || 0) +
      (lateralResult?.totalScore || 0) +
      (archResult?.totalScore || 0)) / 3
  );
  const earnedBP = 150 + Math.round(totalScore * 1.5);

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 animate-fadeIn">
      
      {/* Top Blitz Header Bar */}
      <div className="flex items-center justify-between bg-gradient-to-r from-violet-600 via-pink-600 to-amber-500 p-4 sm:p-5 rounded-3xl text-white shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-black">
            <Zap className="w-6 h-6 text-yellow-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight">3-Minute Cognitive Blitz</span>
              <span className="px-2 py-0.5 rounded-full bg-white/25 text-[10px] font-black uppercase tracking-wider">
                Round {round === 'summary' ? 'Done' : `${round}/3`}
              </span>
            </div>
            <p className="text-xs text-white/80 font-medium">Rapid-fire resistance training against mental sluggishness</p>
          </div>
        </div>

        {/* Timer Pill */}
        {round !== 'summary' && (
          <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-mono text-sm font-black transition-all ${
            timeLeft <= 15
              ? 'bg-rose-500 text-white animate-pulse shadow-md'
              : 'bg-white/20 text-white backdrop-blur-md'
          }`}>
            <Timer className="w-4 h-4" />
            <span>{timeLeft}s</span>
          </div>
        )}

        <button
          onClick={onBack}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          title="Exit Blitz"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* ROUND 1: RAPID FERMI */}
      {round === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-300 shadow-xl space-y-6 relative overflow-hidden bg-mesh-emerald">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-wider">
              ⚡ Round 1: Fast Fermi Estimation
            </span>
            <span className="text-xs text-slate-500 font-bold">1 Tap Assumptions</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
            {fermi.prompt}
          </h3>

          {/* Quick Assumption Chips */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700 block">
              Tap to add logical steps to your decomposition:
            </span>
            <div className="flex flex-wrap gap-2">
              {fermi.quickChips.map((chip, i) => {
                const isSelected = fermiAssumptions.includes(chip);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      playTick();
                      if (isSelected) {
                        setFermiAssumptions(fermiAssumptions.filter((c) => c !== chip));
                      } else {
                        setFermiAssumptions([...fermiAssumptions, chip]);
                      }
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-emerald-600 text-white shadow-md scale-105'
                        : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '} {chip}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Magnitude Dials */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-700 block">
              Quick Select Estimated Order of Magnitude:
            </span>
            <div className="flex flex-wrap gap-2">
              {fermi.magnitudeButtons.map((val, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playTick();
                    setFermiEstimate(val.toString());
                  }}
                  className={`px-4 py-2.5 rounded-xl font-mono text-xs font-black transition-all ${
                    fermiEstimate === val.toString()
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md ring-2 ring-emerald-400'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  ~{val.toLocaleString()} {fermi.unit}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Input */}
          <div className="flex gap-2 items-center">
            <input
              type="text"
              value={fermiEstimate}
              onChange={(e) => setFermiEstimate(e.target.value)}
              placeholder={`Or type exact scalar in ${fermi.unit}...`}
              className="flex-1 px-4 py-3 text-xs font-mono font-bold rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              onClick={() => handleNextRound()}
              className="btn-game px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider flex items-center gap-1.5"
            >
              <span>Lock Round 1</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ROUND 2: RAPID LATERAL */}
      {round === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-indigo-300 shadow-xl space-y-6 relative overflow-hidden bg-mesh-violet">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-black uppercase tracking-wider">
              ⚡ Round 2: Rapid Divergent Deduction
            </span>
            <span className="text-xs text-slate-500 font-bold">1 Tap Interrogation</span>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 text-slate-900 font-serif text-base sm:text-lg">
            "{lateral.scenario}"
          </div>

          {/* Quick Questions Tapping Strip */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700 block">
              Tap suggested Yes/No inquiries to reveal arbiter clues:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {lateral.quickQuestions.map((q, idx) => {
                const asked = lateralLog.find((item) => item.q === q);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (asked) return;
                      const res = evaluateLateralQuestion(q, lateral);
                      if (res.answer === 'YES') playChime();
                      else if (res.answer === 'SOLVED') playFanfare();
                      else playBuzzer();
                      setLateralLog([...lateralLog, { q, a: res.answer, note: res.arbiterNote }]);
                    }}
                    className={`p-3 rounded-xl text-left text-xs font-bold transition-all flex items-center justify-between gap-2 border ${
                      asked
                        ? asked.a === 'YES'
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-slate-100 border-slate-300 text-slate-600 opacity-60'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/50 shadow-sm'
                    }`}
                  >
                    <span>{q}</span>
                    {asked && (
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        asked.a === 'YES' ? 'bg-emerald-600 text-white' : 'bg-slate-400 text-white'
                      }`}>
                        {asked.a}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Hypothesis Answer */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-700 block">
              What was the true mechanism?
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                value={lateralHypothesis}
                onChange={(e) => setLateralHypothesis(e.target.value)}
                placeholder="e.g. He fell from a plane and his parachute failed to open"
                className="flex-1 px-4 py-3 text-xs font-bold rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={() => handleNextRound()}
                className="btn-game px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs uppercase tracking-wider flex items-center gap-1.5"
              >
                <span>Lock Round 2</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ROUND 3: RAPID ARCHITECTURE */}
      {round === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-xl space-y-6 relative overflow-hidden bg-mesh-amber">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider">
              ⚡ Round 3: Architecture Showdown
            </span>
            <span className="text-xs text-slate-500 font-bold">Pick & Defend</span>
          </div>

          <div>
            <h3 className="text-xl font-black text-slate-900">{arch.title}</h3>
            <p className="text-xs text-slate-600 mt-1">{arch.scaleAndConstraints.scale}</p>
          </div>

          {/* 3 Quick Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {arch.options.map((opt) => {
              const isSelected = selectedArchId === opt.id;
              return (
                <div
                  key={opt.id}
                  onClick={() => { playTick(); setSelectedArchId(opt.id); }}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-50 border-amber-500 shadow-md scale-102 ring-2 ring-amber-400/20'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600 block w-max mb-2">
                    {opt.tag}
                  </span>
                  <h4 className="font-extrabold text-xs text-slate-900">{opt.name}</h4>
                  <p className="text-[11px] text-slate-500 mt-1">{opt.description}</p>
                </div>
              );
            })}
          </div>

          {/* Quick Tradeoff Tags */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700 block">
              Tap pros & cons to include in your defense:
            </span>
            <div className="flex flex-wrap gap-2">
              {arch.quickPros.map((pro, i) => {
                const isSelected = archPros.includes(pro);
                return (
                  <button
                    key={`p-${i}`}
                    type="button"
                    onClick={() => {
                      playTick();
                      if (isSelected) setArchPros(archPros.filter((p) => p !== pro));
                      else setArchPros([...archPros, pro]);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '} {pro}
                  </button>
                );
              })}

              {arch.quickCons.map((con, j) => {
                const isSelected = archCons.includes(con);
                return (
                  <button
                    key={`c-${j}`}
                    type="button"
                    onClick={() => {
                      playTick();
                      if (isSelected) setArchCons(archCons.filter((c) => c !== con));
                      else setArchCons([...archCons, con]);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-rose-600 text-white shadow-sm'
                        : 'bg-rose-50 text-rose-800 border border-rose-200'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '} {con}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => handleNextRound()}
              className="btn-game px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-black text-sm uppercase tracking-wider flex items-center gap-2 shadow-lg"
            >
              <span>Finish Blitz & Calculate Score</span>
              <Trophy className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* SUMMARY CELEBRATION */}
      {round === 'summary' && (
        <div className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-amber-400 shadow-2xl space-y-8 text-center relative overflow-hidden">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-tr from-amber-400 to-pink-500 text-white shadow-xl mx-auto animate-bounce">
            <Trophy className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black uppercase tracking-wider">
              Blitz Complete • Synapses Firing
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Cognitive Workout Mastered!
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              You exercised quantitative estimation, divergent riddle solving, and systems trade-off analysis under high resistance!
            </p>
          </div>

          {/* Scores Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
              <span className="text-[11px] font-black uppercase text-emerald-700 block">Fermi Drill</span>
              <span className="text-3xl font-black text-emerald-900">{fermiResult?.totalScore || 85}</span>
              <span className="text-[11px] text-emerald-600 block mt-1 font-bold">{fermiResult?.grade}</span>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200">
              <span className="text-[11px] font-black uppercase text-indigo-700 block">Lateral Riddle</span>
              <span className="text-3xl font-black text-indigo-900">{lateralResult?.totalScore || 90}</span>
              <span className="text-[11px] text-indigo-600 block mt-1 font-bold">{lateralResult?.grade}</span>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
              <span className="text-[11px] font-black uppercase text-amber-700 block">Architecture</span>
              <span className="text-3xl font-black text-amber-900">{archResult?.totalScore || 80}</span>
              <span className="text-[11px] text-amber-600 block mt-1 font-bold">{archResult?.grade}</span>
            </div>
          </div>

          {/* Brain Points Gained Banner */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black text-lg shadow-lg">
            <Flame className="w-6 h-6 animate-pulse" />
            <span>+{earnedBP} Brain Points Earned!</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onFinishBlitz(totalScore, earnedBP)}
              className="btn-game px-8 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-pink-500 hover:from-violet-500 hover:to-pink-400 text-white font-black text-sm uppercase tracking-wider shadow-lg"
            >
              Return to Arena Hub
            </button>
            <button
              onClick={() => {
                setRound(1);
                setTimeLeft(60);
                setIsTimerRunning(true);
              }}
              className="px-6 py-3.5 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-sm flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Play Another Blitz</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
