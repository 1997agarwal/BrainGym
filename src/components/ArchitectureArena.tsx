import React, { useState } from 'react';
import { ARCHITECTURE_CHALLENGES, ArchitectureChallenge } from '../data/challenges';
import { evaluateArchitecture, ArchitectureEvaluationResult } from '../services/evaluator';
import { playGavel, playTick } from '../utils/audio';
import { CheckCircle2, ShieldAlert, Cpu, ArrowLeft, Plus, Trash2, Check, AlertTriangle, Zap } from 'lucide-react';

interface ArchitectureArenaProps {
  onBack: () => void;
  onCompleted: (result: ArchitectureEvaluationResult, challenge: ArchitectureChallenge) => void;
}

export const ArchitectureArena: React.FC<ArchitectureArenaProps> = ({ onBack, onCompleted }) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const challenge = ARCHITECTURE_CHALLENGES[selectedIdx];

  const [selectedOptionId, setSelectedOptionId] = useState<string>(challenge.options[0].id);
  const [rationale, setRationale] = useState<string>('');
  const [failureModes, setFailureModes] = useState<string>('');
  
  const [pros, setPros] = useState<string[]>([
    challenge.quickPros[0] || 'Drastically reduces protocol header payload on cellular metered plans'
  ]);
  const [newPro, setNewPro] = useState<string>('');
  
  const [cons, setCons] = useState<string[]>([
    challenge.quickCons[0] || 'Requires dedicated stateful broker infrastructure'
  ]);
  const [newCon, setNewCon] = useState<string>('');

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
    onCompleted(result, challenge);
  };

  const handleSwitchChallenge = (idx: number) => {
    playTick();
    setSelectedIdx(idx);
    setSelectedOptionId(ARCHITECTURE_CHALLENGES[idx].options[0].id);
    setRationale('');
    setFailureModes('');
    setPros([ARCHITECTURE_CHALLENGES[idx].quickPros[0] || 'Primary architectural advantage']);
    setCons([ARCHITECTURE_CHALLENGES[idx].quickCons[0] || 'Primary operational sacrifice']);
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
          <span>Back to Arena Hub</span>
        </button>

        {/* Challenge Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {ARCHITECTURE_CHALLENGES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => handleSwitchChallenge(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                selectedIdx === idx
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Showdown #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Radiant Dilemma Card */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-wider">
              Systems Synthesis
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-950/40 text-[10px] font-black uppercase tracking-wider">
              Difficulty: {challenge.difficulty}
            </span>
          </div>
          <span className="text-[11px] font-mono text-amber-200 font-bold">
            5-Axis Trade-Off Rubric
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black leading-snug tracking-tight">
          {challenge.title}
        </h2>

        <p className="mt-2 text-xs sm:text-sm text-amber-100 font-medium leading-relaxed max-w-3xl">
          {challenge.scenario}
        </p>

        {/* Physical Constraints Summary */}
        <div className="mt-5 p-4 rounded-2xl bg-black/20 backdrop-blur-md border border-white/20 space-y-2">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-200">
            <ShieldAlert className="w-4 h-4 text-amber-300" />
            <span>Strict Operational Constraints:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/90">
            <div className="bg-white/10 p-2.5 rounded-xl">
              <strong>Scale:</strong> {challenge.scaleAndConstraints.scale}
            </div>
            <div className="bg-white/10 p-2.5 rounded-xl">
              <strong>Network:</strong> {challenge.scaleAndConstraints.network}
            </div>
          </div>
        </div>
      </div>

      {/* Pattern Selection Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-amber-600" />
            <span>Select Your Recommended Architectural Pattern</span>
          </h3>
          <span className="text-xs text-slate-500 font-bold">Tap to choose</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {challenge.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => { playTick(); setSelectedOptionId(opt.id); }}
                className={`p-5 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-amber-50/80 border-amber-500 shadow-lg ring-2 ring-amber-400/20 scale-102'
                    : 'bg-white border-slate-200 hover:border-amber-300 shadow-card'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-slate-700">
                      {opt.tag}
                    </span>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center shadow-sm">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  <h4 className="font-black text-sm text-slate-900">{opt.name}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">{opt.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] space-y-1">
                  <div className="text-emerald-700 font-bold">
                    ✓ {opt.corePros[0]}
                  </div>
                  <div className="text-rose-700 font-bold">
                    ✕ {opt.coreCons[0]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Defense & Trade-off Form */}
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Detailed Strategic Rationale */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-card space-y-3 bg-mesh-amber">
          <div>
            <h3 className="text-base font-black text-slate-900">
              Step 1: Your Architectural Defense & Trade-Off Synthesis
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Explain why this architecture wins under the stated constraints. What are you deliberately optimizing for, and what are you choosing to sacrifice?
            </p>
          </div>

          <textarea
            required
            rows={3}
            value={rationale}
            onChange={(e) => setRationale(e.target.value)}
            placeholder="e.g. Under high packet loss and mobile carrier billing, MQTT with QoS 0 is superior for GPS pings because dropping transient coordinates is preferred over retransmitting stale telemetry..."
            className="w-full p-4 text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
          />
        </div>

        {/* 1-Tap Quick Pros & Cons Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Pros List with Quick Chips */}
          <div className="bg-white rounded-3xl p-6 border-2 border-emerald-200 shadow-card space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Core Advantages Defended</span>
            </h4>

            {/* Quick Pro Chips */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">
                <Zap className="w-3 h-3 text-emerald-600" />
                <span>1-Tap Suggested Pros:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {challenge.quickPros.map((pro, i) => {
                  const added = pros.includes(pro);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        if (added) setPros(pros.filter(p => p !== pro));
                        else handleAddPro(pro);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                        added ? 'bg-emerald-600 text-white shadow-sm' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
                      }`}
                    >
                      {added ? '✓ ' : '+ '} {pro}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Pros */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              {pros.map((p, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200 text-xs text-emerald-900 font-bold">
                  <span>{p}</span>
                  <button
                    type="button"
                    onClick={() => { playTick(); setPros(pros.filter((_, i) => i !== idx)); }}
                    className="text-emerald-400 hover:text-rose-500 ml-2"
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
                placeholder="Or type custom verified advantage..."
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200"
              />
              <button
                type="button"
                onClick={() => handleAddPro()}
                className="px-3.5 py-2 bg-emerald-600 text-white rounded-xl text-xs font-black"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Cons List with Quick Chips */}
          <div className="bg-white rounded-3xl p-6 border-2 border-rose-200 shadow-card space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Conceded Drawbacks & Costs</span>
            </h4>

            {/* Quick Con Chips */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">
                <Zap className="w-3 h-3 text-rose-600" />
                <span>1-Tap Suggested Sacrifices:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {challenge.quickCons.map((con, i) => {
                  const added = cons.includes(con);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        if (added) setCons(cons.filter(c => c !== con));
                        else handleAddCon(con);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                        added ? 'bg-rose-600 text-white shadow-sm' : 'bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200'
                      }`}
                    >
                      {added ? '✓ ' : '+ '} {con}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Cons */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              {cons.map((c, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-rose-50/60 border border-rose-200 text-xs text-rose-900 font-bold">
                  <span>{c}</span>
                  <button
                    type="button"
                    onClick={() => { playTick(); setCons(cons.filter((_, i) => i !== idx)); }}
                    className="text-rose-400 hover:text-rose-600 ml-2"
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
                placeholder="Or type acknowledged tradeoff..."
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200"
              />
              <button
                type="button"
                onClick={() => handleAddCon()}
                className="px-3.5 py-2 bg-rose-600 text-white rounded-xl text-xs font-black"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Step 2: Failure Mode Anticipation */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-card space-y-3 bg-mesh-amber">
          <div>
            <h3 className="text-base font-black text-slate-900">
              Step 2: Failure Mode Anticipation & Disaster Recovery
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              How will this design fail under worst-case network partitions? How do you prevent reconnection stampedes or split-brain states?
            </p>
          </div>

          <textarea
            required
            rows={3}
            value={failureModes}
            onChange={(e) => setFailureModes(e.target.value)}
            placeholder="e.g. When thousands of drivers emerge simultaneously from a tunnel, connection retry storms are mitigated via client-side exponential backoff with full jitter and local ring buffer batching..."
            className="w-full p-4 text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
          />
        </div>

        {/* Action Buttons */}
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
            className="btn-game px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-sm font-black shadow-lg flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Submit Architecture Defense</span>
          </button>
        </div>

      </form>

    </div>
  );
};
