import React, { useState } from 'react';
import { LATERAL_CHALLENGES, LateralChallenge } from '../data/challenges';
import { evaluateLateralQuestion, evaluateLateralHypothesis, LateralFinalResult, LateralQuestionResult } from '../services/evaluator';
import { playChime, playBuzzer, playGavel, playTick, playFanfare } from '../utils/audio';
import { Compass, Send, Lightbulb, CheckCircle2, ChevronRight, ArrowLeft, Zap } from 'lucide-react';

interface QuestionLogEntry {
  question: string;
  answer: 'YES' | 'NO' | 'IRRELEVANT' | 'SOLVED';
  note: string;
}

interface LateralArenaProps {
  onBack: () => void;
  onCompleted: (result: LateralFinalResult, challenge: LateralChallenge) => void;
}

export const LateralArena: React.FC<LateralArenaProps> = ({ onBack, onCompleted }) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const challenge = LATERAL_CHALLENGES[selectedIdx];

  const [questionText, setQuestionText] = useState<string>('');
  const [history, setHistory] = useState<QuestionLogEntry[]>([]);
  const [hypothesisText, setHypothesisText] = useState<string>('');
  const [isSubmittingHypothesis, setIsSubmittingHypothesis] = useState<boolean>(false);
  const [showHintIndex, setShowHintIndex] = useState<number>(-1);

  const askQuestion = (q: string) => {
    if (!q.trim()) return;

    const result: LateralQuestionResult = evaluateLateralQuestion(q, challenge);
    
    if (result.answer === 'YES') {
      playChime();
    } else if (result.answer === 'SOLVED') {
      playFanfare();
    } else {
      playBuzzer();
    }

    setHistory(prev => [
      ...prev,
      {
        question: q.trim(),
        answer: result.answer,
        note: result.arbiterNote
      }
    ]);
    setQuestionText('');
  };

  const handleFinalHypothesis = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hypothesisText.trim()) return;

    playGavel();
    const finalResult = evaluateLateralHypothesis(hypothesisText, history.length, challenge);
    onCompleted(finalResult, challenge);
  };

  const handleSwitchChallenge = (idx: number) => {
    playTick();
    setSelectedIdx(idx);
    setHistory([]);
    setQuestionText('');
    setHypothesisText('');
    setIsSubmittingHypothesis(false);
    setShowHintIndex(-1);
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
          {LATERAL_CHALLENGES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => handleSwitchChallenge(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                selectedIdx === idx
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Conundrum #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Radiant Scenario Card */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-wider">
              Divergent Deduction
            </span>
            <span className="px-3 py-1 rounded-full bg-indigo-950/40 text-[10px] font-black uppercase tracking-wider">
              Difficulty: {challenge.difficulty}
            </span>
          </div>
          <span className="text-[11px] font-mono text-pink-200 font-bold">
            Strict Arbiter: YES / NO / IRRELEVANT
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black leading-snug tracking-tight">
          {challenge.title}
        </h2>

        <div className="mt-4 p-5 rounded-2xl bg-white/15 backdrop-blur-md text-white text-base sm:text-lg font-serif leading-relaxed">
          "{challenge.scenario}"
        </div>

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

      {/* Inquiry & Deduction Stage */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-card space-y-6 bg-mesh-violet">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <Compass className="w-5 h-5 text-indigo-600" />
              <span>Interrogate the Arbiter</span>
            </h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Ask questions to eliminate invalid hypotheses and bisect reality.
            </p>
          </div>
          <span className="text-xs font-black px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
            {history.length} Queries Asked
          </span>
        </div>

        {/* 1-Tap Quick Inquiries */}
        <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 space-y-2">
          <span className="text-[11px] font-black uppercase tracking-wider text-indigo-900 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-indigo-600" />
            <span>1-Tap Suggested Inquiries:</span>
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {challenge.quickQuestions.map((q, idx) => {
              const asked = history.find(h => h.question.includes(q.replace(/^[^\w]+/, '').trim().substring(0, 15)));
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => askQuestion(q)}
                  className={`p-3 rounded-xl text-left text-xs font-bold transition-all flex items-center justify-between gap-2 border ${
                    asked
                      ? asked.answer === 'YES'
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : 'bg-slate-100 border-slate-300 text-slate-600 opacity-60'
                      : 'bg-white border-indigo-200/80 text-slate-800 hover:border-indigo-500 hover:bg-indigo-50/50 shadow-sm'
                  }`}
                >
                  <span>{q}</span>
                  {asked && (
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                      asked.answer === 'YES' ? 'bg-emerald-600 text-white' : 'bg-slate-400 text-white'
                    }`}>
                      {asked.answer}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Log History */}
        <div className="space-y-3 min-h-[120px] max-h-[340px] overflow-y-auto pr-1">
          {history.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs font-medium space-y-1">
              <p>No custom inquiries asked yet.</p>
              <p className="text-[11px]">Tap any suggestion above or type below!</p>
            </div>
          ) : (
            history.map((entry, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 text-xs shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2">
                    <span className="font-mono font-black text-slate-400">Q{idx + 1}:</span>
                    <span className="font-bold text-slate-900">{entry.question}</span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider uppercase whitespace-nowrap shadow-sm ${
                      entry.answer === 'YES'
                        ? 'bg-emerald-500 text-white'
                        : entry.answer === 'NO'
                        ? 'bg-rose-500 text-white'
                        : entry.answer === 'SOLVED'
                        ? 'bg-amber-400 text-slate-950 font-black'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {entry.answer}
                  </span>
                </div>
                <div className="pl-6 text-slate-600 text-[11px] border-l-2 border-indigo-200">
                  {entry.note}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Question Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            askQuestion(questionText);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="Type your own Yes/No query: e.g. Did he jump from an airplane?"
            className="flex-1 px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          />
          <button
            type="submit"
            className="btn-game px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Ask</span>
          </button>
        </form>

        {/* Toggle Final Hypothesis Mode */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">
            Ready to explain the true mechanism?
          </span>
          <button
            type="button"
            onClick={() => {
              playTick();
              setIsSubmittingHypothesis(!isSubmittingHypothesis);
            }}
            className="btn-game px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black uppercase tracking-wider"
          >
            {isSubmittingHypothesis ? 'Close Solution Form' : 'Submit Final Hypothesis'}
          </button>
        </div>

        {/* Final Hypothesis Form */}
        {isSubmittingHypothesis && (
          <form onSubmit={handleFinalHypothesis} className="p-6 rounded-3xl bg-indigo-50/80 border-2 border-indigo-300 space-y-4 animate-fadeIn">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-indigo-900">
                Your Final Deductive Synthesis
              </h4>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Explain the complete underlying story, the mechanism, and why the strange situation occurred.
              </p>
            </div>

            <textarea
              required
              rows={3}
              value={hypothesisText}
              onChange={(e) => setHypothesisText(e.target.value)}
              placeholder="e.g. The man jumped from a malfunctioning airplane. The unopened package in his hands was his parachute, which failed to open..."
              className="w-full p-4 text-xs rounded-2xl border border-indigo-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                className="btn-game px-7 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Verify Solution</span>
              </button>
            </div>
          </form>
        )}
      </div>

    </div>
  );
};
