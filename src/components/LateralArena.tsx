import React, { useState } from 'react';
import { LATERAL_CHALLENGES, LateralChallenge } from '../data/challenges';
import { evaluateLateralQuestion, evaluateLateralHypothesis, LateralFinalResult, LateralQuestionResult } from '../services/evaluator';
import { playChime, playBuzzer, playGavel, playTick, playFanfare } from '../utils/audio';
import { Compass, Send, Lightbulb, CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react';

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

  const handleAskQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;

    const result: LateralQuestionResult = evaluateLateralQuestion(questionText, challenge);
    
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
        question: questionText.trim(),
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
          {LATERAL_CHALLENGES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => handleSwitchChallenge(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedIdx === idx
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Conundrum #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Scenario Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider border border-indigo-100">
              Divergent Deduction
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
              Difficulty: {challenge.difficulty}
            </span>
          </div>
          <span className="text-xs text-slate-500 font-mono">
            Strict Arbiter: YES / NO / IRRELEVANT
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
          {challenge.title}
        </h2>

        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70 text-slate-800 text-base sm:text-lg leading-relaxed font-serif">
          "{challenge.scenario}"
        </div>

        {/* Clue disclosure */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span>Progressive Clues ({challenge.hints.length} available)</span>
          </div>
          {showHintIndex < challenge.hints.length - 1 && (
            <button
              type="button"
              onClick={() => {
                playTick();
                setShowHintIndex(prev => prev + 1);
              }}
              className="text-xs text-amber-700 font-medium hover:underline flex items-center gap-1"
            >
              <span>Reveal Clue #{showHintIndex + 2}</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          )}
        </div>

        {showHintIndex >= 0 && (
          <div className="space-y-2 mt-2">
            {challenge.hints.slice(0, showHintIndex + 1).map((hint, hIdx) => (
              <div
                key={hIdx}
                className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 text-xs text-amber-900 flex items-start gap-2 animate-fadeIn"
              >
                <span className="font-bold">Clue #{hIdx + 1}:</span>
                <span>{hint}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Inquiry & Deduction Log */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Compass className="w-5 h-5 text-indigo-600" />
              <span>Interrogate the Arbiter</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Ask targeted Yes/No questions to eliminate invalid hypotheses and bisect reality.
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 text-slate-600">
            {history.length} Queries Asked
          </span>
        </div>

        {/* Question Log History */}
        <div className="space-y-3 min-h-[140px] max-h-[380px] overflow-y-auto pr-1">
          {history.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-xs space-y-2">
              <p>No questions asked yet.</p>
              <p className="text-[11px] text-slate-400">
                Try asking: "Did he fall from the sky?", "Was there a natural disaster?", or "Was it daylight?"
              </p>
            </div>
          ) : (
            history.map((entry, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2 text-xs transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2">
                    <span className="font-mono font-bold text-slate-400">Q{idx + 1}:</span>
                    <span className="font-medium text-slate-900">{entry.question}</span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold tracking-wider uppercase whitespace-nowrap ${
                      entry.answer === 'YES'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : entry.answer === 'NO'
                        ? 'bg-rose-100 text-rose-800 border border-rose-300'
                        : entry.answer === 'SOLVED'
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : 'bg-slate-200 text-slate-700 border border-slate-300'
                    }`}
                  >
                    {entry.answer}
                  </span>
                </div>
                <div className="pl-6 text-slate-500 text-[11px] border-l-2 border-slate-200">
                  {entry.note}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Question Input Form */}
        <form onSubmit={handleAskQuestion} className="flex gap-2">
          <input
            type="text"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="e.g. Was the unopened package designed to save his life?"
            className="flex-1 px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
          <button
            type="submit"
            className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Ask Arbiter</span>
          </button>
        </form>

        {/* Toggle Final Hypothesis Mode */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Confident you've cracked the mystery?
          </span>
          <button
            type="button"
            onClick={() => {
              playTick();
              setIsSubmittingHypothesis(!isSubmittingHypothesis);
            }}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all"
          >
            {isSubmittingHypothesis ? 'Hide Hypothesis Form' : 'Submit Final Hypothesis'}
          </button>
        </div>

        {/* Final Hypothesis Form */}
        {isSubmittingHypothesis && (
          <form onSubmit={handleFinalHypothesis} className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-200/80 space-y-4 animate-fadeIn">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                Your Final Deductive Synthesis
              </h4>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Explain the complete underlying story, the mechanism, and why the strange situation occurred.
              </p>
            </div>

            <textarea
              required
              rows={4}
              value={hypothesisText}
              onChange={(e) => setHypothesisText(e.target.value)}
              placeholder="e.g. The man was a skydiver whose parachute failed to open. He jumped from a malfunctioning plane..."
              className="w-full p-4 text-xs rounded-xl border border-indigo-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />

            <div className="flex justify-end gap-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Submit Solution</span>
              </button>
            </div>
          </form>
        )}
      </div>

    </div>
  );
};
