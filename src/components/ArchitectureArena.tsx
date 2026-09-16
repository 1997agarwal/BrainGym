import React, { useState } from 'react';
import { ARCHITECTURE_CHALLENGES, ArchitectureChallenge } from '../data/challenges';
import { evaluateArchitecture, ArchitectureEvaluationResult } from '../services/evaluator';
import { playGavel, playTick } from '../utils/audio';
import { CheckCircle2, ShieldAlert, Cpu, ArrowLeft, Plus, Trash2, Check, AlertTriangle } from 'lucide-react';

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
  
  // Structured pros / cons the user explicitly articulates
  const [pros, setPros] = useState<string[]>([
    'Drastically reduces protocol header payload on cellular metered plans'
  ]);
  const [newPro, setNewPro] = useState<string>('');
  
  const [cons, setCons] = useState<string[]>([
    'Requires dedicated stateful broker infrastructure and edge connection management'
  ]);
  const [newCon, setNewCon] = useState<string>('');

  const handleAddPro = () => {
    if (!newPro.trim()) return;
    playTick();
    setPros([...pros, newPro.trim()]);
    setNewPro('');
  };

  const handleAddCon = () => {
    if (!newCon.trim()) return;
    playTick();
    setCons([...cons, newCon.trim()]);
    setNewCon('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rationale.trim() || !failureModes.trim()) {
      alert('Please provide both your architectural rationale and failure mode mitigation.');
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
    setPros(['Primary architectural advantage for this scale']);
    setCons(['Primary operational complexity or tradeoff sacrificed']);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">

      {/* Top Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => { playTick(); onBack(); }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Disciplines</span>
        </button>

        {/* Challenge Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {ARCHITECTURE_CHALLENGES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => handleSwitchChallenge(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedIdx === idx
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Showdown #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Scenario & System Constraints Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider border border-amber-200/60">
              Systems Synthesis
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
              Difficulty: {challenge.difficulty}
            </span>
          </div>
          <span className="text-xs text-slate-500 font-mono">
            5-Axis Trade-Off Rubric
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
          {challenge.title}
        </h2>

        <p className="text-sm text-slate-600 leading-relaxed">
          {challenge.scenario}
        </p>

        {/* Operational Constraints Box */}
        <div className="p-5 rounded-2xl bg-amber-50/40 border border-amber-200/70 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <span>Strict Operational Constraints & Physical Limits</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
            <div className="bg-white/80 p-3 rounded-xl border border-amber-100">
              <span className="font-semibold text-amber-900 block">Workload Scale:</span>
              <span className="text-slate-600">{challenge.scaleAndConstraints.scale}</span>
            </div>
            <div className="bg-white/80 p-3 rounded-xl border border-amber-100">
              <span className="font-semibold text-amber-900 block">Network & Environment:</span>
              <span className="text-slate-600">{challenge.scaleAndConstraints.network}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-amber-200/40">
            <span className="text-[11px] font-bold text-amber-900 block mb-1.5">Mandatory SLA / SLOs:</span>
            <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
              {challenge.scaleAndConstraints.constraints.map((c, i) => (
                <li key={i} className="leading-relaxed">{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Option Selection Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-amber-600" />
            <span>Select Your Recommended Architectural Pattern</span>
          </h3>
          <span className="text-xs text-slate-500 font-medium">Click to select and defend</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {challenge.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => { playTick(); setSelectedOptionId(opt.id); }}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-amber-50/50 border-amber-400 shadow-md ring-2 ring-amber-400/20'
                    : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-card'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                      {opt.tag}
                    </span>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  <h4 className="font-bold text-sm text-slate-900">{opt.name}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{opt.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] space-y-1">
                  <div className="text-emerald-700 font-medium">
                    ✓ {opt.corePros[0]}
                  </div>
                  <div className="text-rose-700 font-medium">
                    ✕ {opt.coreCons[0]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Defense & Trade-off Submission Form */}
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Detailed Rationale */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Step 1: Your Architectural Defense & Trade-Off Synthesis
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Explain why this architecture wins under the stated constraints. What are you deliberately optimizing for, and what are you choosing to sacrifice?
            </p>
          </div>

          <textarea
            required
            rows={4}
            value={rationale}
            onChange={(e) => setRationale(e.target.value)}
            placeholder="e.g. Under high packet loss and mobile carrier billing, MQTT with QoS 0 is superior for GPS pings because dropping transient coordinates is preferred over retransmitting stale telemetry..."
            className="w-full p-4 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>

        {/* Structured Pros & Cons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Pros List */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Core Advantages Defended</span>
            </h4>

            <div className="space-y-2">
              {pros.map((p, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100 text-xs text-emerald-900">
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
                placeholder="Add verified benefit..."
                className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200"
              />
              <button
                type="button"
                onClick={handleAddPro}
                className="px-3 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Cons List */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Conceded Drawbacks & Costs</span>
            </h4>

            <div className="space-y-2">
              {cons.map((c, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-rose-50/60 border border-rose-100 text-xs text-rose-900">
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
                placeholder="Acknowledge concrete sacrifice..."
                className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200"
              />
              <button
                type="button"
                onClick={handleAddCon}
                className="px-3 py-2 bg-rose-600 text-white rounded-lg text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Failure Mode Anticipation */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Step 2: Failure Mode Anticipation & Disaster Recovery
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              How will this design fail under worst-case network or hardware partition? How do you prevent reconnection stampedes or split-brain states?
            </p>
          </div>

          <textarea
            required
            rows={3}
            value={failureModes}
            onChange={(e) => setFailureModes(e.target.value)}
            placeholder="e.g. When thousands of drivers emerge simultaneously from a tunnel, connection retry storms are mitigated via client-side exponential backoff with full jitter and local ring buffer batching..."
            className="w-full p-4 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>

        {/* Submit Action */}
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
            className="px-7 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Submit Architecture Defense</span>
          </button>
        </div>

      </form>

    </div>
  );
};
