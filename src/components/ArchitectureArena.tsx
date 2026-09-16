import React, { useState, useEffect } from 'react';
import { ARCHITECTURE_CHALLENGES, ArchitectureChallenge, getArchitectureChallenge } from '../data/challenges';
import { evaluateArchitecture, ArchitectureEvaluationResult } from '../services/evaluator';
import { playGavel, playTick, playChime, playFanfare } from '../utils/audio';
import { Layers, ArrowLeft, Plus, Trash2, Check, AlertTriangle, Zap, RefreshCw, Trophy, BookOpen, AlertCircle } from 'lucide-react';

interface ArchitectureArenaProps {
  onBack: () => void;
  onCompleted: (result: ArchitectureEvaluationResult, challenge: ArchitectureChallenge) => void;
  challengeId?: string;
  levelNumber?: number;
}

export const ArchitectureArena: React.FC<ArchitectureArenaProps> = ({
  onBack,
  onCompleted,
  challengeId,
  levelNumber
}) => {
  const [challenge, setChallenge] = useState<ArchitectureChallenge>(() => getArchitectureChallenge(challengeId));

  const [selectedOptionId, setSelectedOptionId] = useState<string>(challenge.options[0].id);
  const [rationale, setRationale] = useState<string>('');
  const [failureModes, setFailureModes] = useState<string>('');
  
  const [pros, setPros] = useState<string[]>([]);
  const [newPro, setNewPro] = useState<string>('');
  
  const [cons, setCons] = useState<string[]>([]);
  const [newCon, setNewCon] = useState<string>('');

  // Socratic Coach Feedback State
  const [evaluation, setEvaluation] = useState<ArchitectureEvaluationResult | null>(null);

  useEffect(() => {
    if (challengeId) {
      const found = getArchitectureChallenge(challengeId);
      setChallenge(found);
      setSelectedOptionId(found.options[0].id);
      setRationale('');
      setFailureModes('');
      setPros([found.quickPros[0] || 'Core advantage of this approach']);
      setCons([found.quickCons[0] || 'Core operational sacrifice']);
      setEvaluation(null);
    } else {
      setPros([challenge.quickPros[0] || 'Core advantage of this approach']);
      setCons([challenge.quickCons[0] || 'Core operational sacrifice']);
    }
  }, [challengeId]);

  const handleAddPro = (val?: string) => {
    const text = (val || newPro).trim();
    if (!text) return;
    playTick();
    if (!pros.includes(text)) setPros([...pros, text]);
    if (!val) setNewPro('');
  };

  const handleAddCon = (val?: string) => {
    const text = (val || newCon).trim();
    if (!text) return;
    playTick();
    if (!cons.includes(text)) setCons([...cons, text]);
    if (!val) setNewCon('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rationale.trim() || !failureModes.trim()) {
      alert('Please provide your architectural rationale and failure mode mitigation.');
      return;
    }

    playGavel();
    const result = evaluateArchitecture(
      selectedOptionId,
      rationale,
      pros,
      cons,
      failureModes,
      challenge
    );
    setEvaluation(result);

    if (result.totalScore >= 75) {
      playFanfare();
    } else {
      playChime();
    }
  };

  const handleRefineDefense = () => {
    playTick();
    setEvaluation(null);
  };

  const handleAcceptAndFinish = () => {
    if (!evaluation) return;
    playTick();
    onCompleted(evaluation, challenge);
  };

  const handleSwitchChallenge = (c: ArchitectureChallenge) => {
    playTick();
    setChallenge(c);
    setSelectedOptionId(c.options[0].id);
    setRationale('');
    setFailureModes('');
    setPros([c.quickPros[0] || 'Primary architectural advantage']);
    setCons([c.quickCons[0] || 'Primary operational sacrifice']);
    setEvaluation(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 animate-fadeIn">

      {/* Top Breadcrumb Nav */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          onClick={() => { playTick(); onBack(); }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Levels Map</span>
        </button>

        {!levelNumber && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {ARCHITECTURE_CHALLENGES.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleSwitchChallenge(item)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                  challenge.id === item.id
                    ? 'bg-amber-500 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Trade-off #{idx + 1}
              </button>
            ))}
          </div>
        )}

        {levelNumber && (
          <div className="px-3 py-1 rounded-xl bg-amber-100 text-amber-900 text-xs font-black flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-amber-600" />
            <span>Level {levelNumber}: {challenge.title}</span>
          </div>
        )}
      </div>

      {/* Radiant Architecture Header */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-wider">
              {challenge.topic}
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-950/40 text-[10px] font-black uppercase tracking-wider">
              Level: {challenge.difficulty}
            </span>
          </div>
          <span className="text-[11px] font-mono text-amber-200 font-bold">
            Zero-Search Architecture Defense
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black leading-snug tracking-tight">
          {challenge.title}
        </h2>

        <p className="mt-2 text-xs sm:text-sm text-amber-100 font-medium leading-relaxed max-w-2xl">
          {challenge.scenario}
        </p>

        {/* Scale & Constraints Box */}
        <div className="mt-5 pt-4 border-t border-white/20 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md">
            <span className="font-black text-amber-200 block mb-1">Scale & Network Profile:</span>
            <ul className="space-y-1 text-white/90">
              <li>• <strong>Scale:</strong> {challenge.scaleAndConstraints.scale}</li>
              <li>• <strong>Network:</strong> {challenge.scaleAndConstraints.network}</li>
            </ul>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md">
            <span className="font-black text-amber-200 block mb-1">Hard Non-Negotiable Constraints:</span>
            <ul className="space-y-1 text-white/90">
              {challenge.scaleAndConstraints.constraints.map((c, cIdx) => (
                <li key={cIdx}>⚠️ {c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Socratic Coach Diagnostic Panel */}
      {evaluation && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-300/80 shadow-card space-y-6 bg-gradient-to-b from-amber-50/50 to-white animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500 text-white">
                Principal Systems Review
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                {evaluation.grade}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 font-medium">
                {evaluation.critique}
              </p>
            </div>

            <div className="text-right">
              <span className="text-3xl font-black text-amber-600">
                {evaluation.totalScore}
              </span>
              <span className="text-xs font-bold text-slate-400">/100</span>
              <div className="text-[10px] font-black uppercase text-slate-500">
                Architecture Score
              </div>
            </div>
          </div>

          {/* Radar Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {Object.entries(evaluation.radarScores).map(([key, val]) => (
              <div key={key} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 truncate">
                  {key.replace(/([A-Z])/g, ' $1')}
                </div>
                <div className="text-base font-black text-slate-900 mt-0.5">
                  {val}/20
                </div>
              </div>
            ))}
          </div>

          {/* Socratic Diagnosis */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-wider">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span>Cognitive Diagnosis: Trade-Off Completeness</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {evaluation.socraticDiagnosis}
            </p>
          </div>

          {/* Mental Model */}
          <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-indigo-900 uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>Systems Design Mental Model</span>
            </div>
            <p className="text-xs text-indigo-950 font-bold leading-relaxed">
              {evaluation.mentalModel}
            </p>
          </div>

          {/* Actionable Guidance */}
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-amber-900 uppercase tracking-wider">
              <Zap className="w-4 h-4 text-amber-600" />
              <span>Coach's Operational Benchmark</span>
            </div>
            <p className="text-xs text-amber-950 font-medium leading-relaxed">
              {evaluation.correctiveGuidance}
            </p>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
            {evaluation.canRetry && (
              <button
                type="button"
                onClick={handleRefineDefense}
                className="btn-game w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
              >
                <RefreshCw className="w-4 h-4 text-slate-950" />
                <span>Refine Rationale & Mitigations</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleAcceptAndFinish}
              className={`btn-game w-full sm:w-auto px-7 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg ${
                evaluation.totalScore >= 75
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                  : 'bg-amber-600 hover:bg-amber-500 text-white'
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-200" />
              <span>
                {evaluation.totalScore >= 75 ? 'Principal Mastery! Claim Points' : 'Accept Score & Progress'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Main Interactive Stage */}
      {!evaluation && (
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Step 1: Select Your Architectural Path */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-card space-y-4">
            <h3 className="text-base font-black text-slate-900">
              Step 1: Choose Your Architecture Stance
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {challenge.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => { playTick(); setSelectedOptionId(opt.id); }}
                    className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-amber-500 bg-amber-50/40 shadow-md ring-2 ring-amber-500/20'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        {opt.tag}
                      </span>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </div>
                    <h4 className="text-base font-black text-slate-900 mt-2">
                      {opt.name}
                    </h4>
                    <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed">
                      {opt.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Trade-off Breakdown (Pros & Cons) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Pros Column */}
            <div className="bg-white rounded-3xl p-6 border-2 border-slate-200/90 shadow-card space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black text-emerald-800 flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Key Advantages (Pros)</span>
                </h4>
                <span className="text-[11px] font-black text-emerald-600">
                  {pros.length} Identified
                </span>
              </div>

              {/* 1-Tap Quick Pros */}
              <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-1.5">
                <span className="text-[10px] font-black uppercase text-emerald-900">
                  1-Tap Suggested Advantages:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {challenge.quickPros.map((qp, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAddPro(qp)}
                      className="px-2.5 py-1 rounded-xl text-[11px] font-medium bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-left"
                    >
                      + {qp}
                    </button>
                  ))}
                </div>
              </div>

              {/* Logged Pros */}
              <div className="space-y-2">
                {pros.map((p, idx) => (
                  <div key={idx} className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <span>{p}</span>
                    <button
                      type="button"
                      onClick={() => setPros(pros.filter((_, i) => i !== idx))}
                      className="text-slate-400 hover:text-rose-500 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newPro}
                  onChange={(e) => setNewPro(e.target.value)}
                  placeholder="Add another pro..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <button
                  type="button"
                  onClick={() => handleAddPro()}
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Cons Column */}
            <div className="bg-white rounded-3xl p-6 border-2 border-slate-200/90 shadow-card space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black text-rose-800 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>Crucial Trade-offs (Cons)</span>
                </h4>
                <span className="text-[11px] font-black text-rose-600">
                  {cons.length} Acknowledged
                </span>
              </div>

              {/* 1-Tap Quick Cons */}
              <div className="p-3 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-1.5">
                <span className="text-[10px] font-black uppercase text-rose-900">
                  1-Tap Operational Sacrifices:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {challenge.quickCons.map((qc, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAddCon(qc)}
                      className="px-2.5 py-1 rounded-xl text-[11px] font-medium bg-white hover:bg-rose-100 text-rose-900 border border-rose-300 text-left"
                    >
                      + {qc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Logged Cons */}
              <div className="space-y-2">
                {cons.map((c, idx) => (
                  <div key={idx} className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <span>{c}</span>
                    <button
                      type="button"
                      onClick={() => setCons(cons.filter((_, i) => i !== idx))}
                      className="text-slate-400 hover:text-rose-500 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCon}
                  onChange={(e) => setNewCon(e.target.value)}
                  placeholder="Add another con..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <button
                  type="button"
                  onClick={() => handleAddCon()}
                  className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Step 3: Rationale & Failure Mode Defense */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-card space-y-5">
            <div>
              <h3 className="text-base font-black text-slate-900">
                Step 3: Executive Architecture Defense & Degraded-State Mitigations
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Explain your decision. The AI Evaluator looks for concrete mentions of latency, network retries, concurrency, and graceful degradation.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-700">
                Architectural Rationale:
              </label>
              <textarea
                rows={3}
                required
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
                placeholder="Explain why this approach is the optimal balance of constraints, latency, and operational burden..."
                className="w-full p-3.5 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium leading-relaxed"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-700">
                Worst-Case Failure Mode & Degraded-State Mitigation:
              </label>
              <textarea
                rows={3}
                required
                value={failureModes}
                onChange={(e) => setFailureModes(e.target.value)}
                placeholder="What happens when the broker crashes or network partitions occur? How does the client gracefully handle backpressure?"
                className="w-full p-3.5 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium leading-relaxed"
              />
            </div>

            {/* Submit Bar */}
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
                className="btn-game px-8 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-black shadow-lg flex items-center gap-2"
              >
                <Zap className="w-4 h-4" />
                <span>Submit Defense for Review</span>
              </button>
            </div>
          </div>

        </form>
      )}

    </div>
  );
};
