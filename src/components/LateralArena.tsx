import React, { useState, useEffect } from 'react';
import { LATERAL_CHALLENGES, LateralChallenge, getLateralChallenge } from '../data/challenges';
import { evaluateLateralQuestion, evaluateLateralHypothesis, LateralFinalResult, LateralQuestionResult } from '../services/evaluator';
import { playChime, playBuzzer, playGavel, playTick, playFanfare } from '../utils/audio';
import { Compass, Send, Lightbulb, CheckCircle2, ChevronRight, ArrowLeft, Zap, RefreshCw, Trophy, BookOpen, AlertCircle } from 'lucide-react';

interface QuestionLogEntry {
  question: string;
  answer: 'YES' | 'NO' | 'IRRELEVANT' | 'SOLVED';
  note: string;
}

interface LateralArenaProps {
  onBack: () => void;
  onCompleted: (result: LateralFinalResult, challenge: LateralChallenge) => void;
  challengeId?: string;
  levelNumber?: number;
}

export const LateralArena: React.FC<LateralArenaProps> = ({
  onBack,
  onCompleted,
  challengeId,
  levelNumber
}) => {
  const [challenge, setChallenge] = useState<LateralChallenge>(() => getLateralChallenge(challengeId));

  const [questionText, setQuestionText] = useState<string>('');
  const [history, setHistory] = useState<QuestionLogEntry[]>([]);
  const [hypothesisText, setHypothesisText] = useState<string>('');
  const [isSubmittingHypothesis, setIsSubmittingHypothesis] = useState<boolean>(false);
  const [showHintIndex, setShowHintIndex] = useState<number>(-1);

  // Socratic Coach Feedback State
  const [evaluation, setEvaluation] = useState<LateralFinalResult | null>(null);

  useEffect(() => {
    if (challengeId) {
      const found = getLateralChallenge(challengeId);
      setChallenge(found);
      setHistory([]);
      setQuestionText('');
      setHypothesisText('');
      setIsSubmittingHypothesis(false);
      setEvaluation(null);
      setShowHintIndex(-1);
    }
  }, [challengeId]);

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
    setEvaluation(finalResult);

    if (finalResult.isCorrect || finalResult.totalScore >= 75) {
      playFanfare();
    } else {
      playChime();
    }
  };

  const handleRefineHypothesis = () => {
    playTick();
    setEvaluation(null);
    setIsSubmittingHypothesis(false);
  };

  const handleAcceptAndFinish = () => {
    if (!evaluation) return;
    playTick();
    onCompleted(evaluation, challenge);
  };

  const handleSwitchChallenge = (c: LateralChallenge) => {
    playTick();
    setChallenge(c);
    setHistory([]);
    setQuestionText('');
    setHypothesisText('');
    setIsSubmittingHypothesis(false);
    setShowHintIndex(-1);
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
            {LATERAL_CHALLENGES.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleSwitchChallenge(item)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                  challenge.id === item.id
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Conundrum #{idx + 1}
              </button>
            ))}
          </div>
        )}

        {levelNumber && (
          <div className="px-3 py-1 rounded-xl bg-indigo-100 text-indigo-900 text-xs font-black flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-indigo-600" />
            <span>Level {levelNumber}: {challenge.title}</span>
          </div>
        )}
      </div>

      {/* Mystery Banner */}
      <div className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-wider">
              {challenge.topic}
            </span>
            <span className="px-3 py-1 rounded-full bg-indigo-950/40 text-[10px] font-black uppercase tracking-wider">
              Difficulty: {challenge.difficulty}
            </span>
          </div>
          <span className="text-[11px] font-mono text-indigo-200 font-bold">
            Zero-Search Lateral Deduction
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black leading-snug tracking-tight">
          {challenge.title}
        </h2>

        <p className="mt-3 text-sm sm:text-base text-indigo-100 font-medium leading-relaxed bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15">
          "{challenge.scenario}"
        </p>

        {/* Hints */}
        <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-white/90">
            <Lightbulb className="w-4 h-4 text-amber-300" />
            <span>Investigative Clues ({challenge.hints.length} available)</span>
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

      {/* Socratic Coach Diagnostic Panel */}
      {evaluation && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-indigo-300/80 shadow-card space-y-6 bg-gradient-to-b from-indigo-50/50 to-white animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${
                evaluation.isCorrect ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white'
              }`}>
                {evaluation.isCorrect ? 'Breakthrough Confirmed!' : 'Socratic Coach Analysis'}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                {evaluation.grade}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 font-medium">
                {evaluation.critique}
              </p>
            </div>

            <div className="text-right">
              <span className="text-3xl font-black text-indigo-600">
                {evaluation.totalScore}
              </span>
              <span className="text-xs font-bold text-slate-400">/100</span>
              <div className="text-[10px] font-black uppercase text-slate-500">
                Deduction Score
              </div>
            </div>
          </div>

          {/* Socratic Diagnosis */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-wider">
              <AlertCircle className="w-4 h-4 text-indigo-600" />
              <span>Cognitive Diagnosis: Assumption Framing</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {evaluation.socraticDiagnosis}
            </p>
          </div>

          {/* Mental Model */}
          <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-indigo-900 uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>Lateral Thinking Mental Model</span>
            </div>
            <p className="text-xs text-indigo-950 font-bold leading-relaxed">
              {evaluation.mentalModel}
            </p>
          </div>

          {/* Actionable Guidance */}
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-amber-900 uppercase tracking-wider">
              <Zap className="w-4 h-4 text-amber-600" />
              <span>Coach's Actionable Clue</span>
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
                onClick={handleRefineHypothesis}
                className="btn-game w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
              >
                <RefreshCw className="w-4 h-4 text-white" />
                <span>Refine Hypothesis & Inquire More</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleAcceptAndFinish}
              className={`btn-game w-full sm:w-auto px-7 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg ${
                evaluation.isCorrect || evaluation.totalScore >= 75
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white'
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>
                {evaluation.isCorrect || evaluation.totalScore >= 75 ? 'Claim Brain Points & Level Up' : 'Accept Score & Progress'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Main Interactive Stage */}
      {!evaluation && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Left 2 Cols: Question Bar & Arbiter Transcript */}
          <div className="md:col-span-2 space-y-6">

            {/* Quick 1-Tap Inquiry Buttons */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-slate-200/90 shadow-card space-y-3 bg-mesh-violet">
              <span className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-indigo-600" />
                <span>1-Tap Key Diagnostic Questions:</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {challenge.quickQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => askQuestion(q)}
                    className="px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-50 hover:bg-indigo-50 text-slate-800 border border-slate-200 hover:border-indigo-300 transition-all text-left"
                  >
                    ? {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Question Ask Bar */}
            <div className="bg-white rounded-3xl p-5 border-2 border-slate-200/90 shadow-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-slate-700">
                  Ask the Arbiter a Yes/No Question:
                </span>
                <span className="text-xs font-mono font-bold text-indigo-600">
                  {history.length} Questions Asked
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      askQuestion(questionText);
                    }
                  }}
                  placeholder="e.g. Was anyone else in the elevator with him?"
                  className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                />
                <button
                  type="button"
                  onClick={() => askQuestion(questionText)}
                  className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black flex items-center gap-1.5 transition-colors shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Inquire</span>
                </button>
              </div>
            </div>

            {/* Live Arbiter Log History */}
            <div className="bg-white rounded-3xl p-6 border-2 border-slate-200/90 shadow-card space-y-4">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Compass className="w-4 h-4 text-indigo-600" />
                <span>Interrogation Transcript</span>
              </h3>

              {history.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400 font-medium">
                  No questions asked yet. Tap a suggested question or type your own hypothesis test above.
                </div>
              ) : (
                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  {history.map((entry, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 animate-fadeIn"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800">
                          Q: {entry.question}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          entry.answer === 'YES'
                            ? 'bg-emerald-100 text-emerald-800'
                            : entry.answer === 'NO'
                            ? 'bg-rose-100 text-rose-800'
                            : entry.answer === 'SOLVED'
                            ? 'bg-amber-400 text-slate-950 font-black'
                            : 'bg-slate-200 text-slate-700'
                        }`}>
                          {entry.answer}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-medium">
                        Arbiter Note: {entry.note}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Right Col: Final Hypothesis Submission Card */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border-2 border-slate-200/90 shadow-card space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-black text-sm">
                  💡
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">
                    Ready to Solve?
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Synthesize the full explanation of the conundrum.
                  </p>
                </div>
              </div>

              {!isSubmittingHypothesis ? (
                <button
                  type="button"
                  onClick={() => { playTick(); setIsSubmittingHypothesis(true); }}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-pink-500 hover:from-indigo-500 hover:to-pink-400 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all"
                >
                  Enter Final Hypothesis
                </button>
              ) : (
                <form onSubmit={handleFinalHypothesis} className="space-y-3 animate-fadeIn">
                  <textarea
                    rows={6}
                    required
                    value={hypothesisText}
                    onChange={(e) => setHypothesisText(e.target.value)}
                    placeholder="Describe the entire mechanism: who was involved, what was the physical constraint, and why the strange behavior occurred..."
                    className="w-full p-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setIsSubmittingHypothesis(false)}
                      className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-black uppercase tracking-wider shadow-md flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Submit Solution</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Cognitive Safeguard Box */}
            <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 text-xs space-y-1.5 text-indigo-950">
              <span className="font-black flex items-center gap-1 text-[11px] uppercase tracking-wider">
                🛡️ Cognitive Resistance Rule:
              </span>
              <p className="text-[11px] leading-relaxed">
                Resist opening an AI chatbot or search engine. The mental resistance of connecting clues on your own produces genuine neuroplasticity.
              </p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
