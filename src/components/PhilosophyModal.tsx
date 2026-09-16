import React from 'react';
import { Brain, ShieldAlert, X, Dumbbell } from 'lucide-react';
import { playTick } from '../utils/audio';

interface PhilosophyModalProps {
  onClose: () => void;
}

export const PhilosophyModal: React.FC<PhilosophyModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-950/40 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-10 border border-slate-200 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={() => { playTick(); onClose(); }}
          className="absolute right-5 top-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
              The Cognitive Atrophy Manifesto
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Why BrainGym Exists
            </h2>
          </div>
        </div>

        {/* Manifesto Content */}
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/70 text-amber-900 text-xs sm:text-sm flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-snug">
              <strong>The 10-Year Warning:</strong> If we delegate sentence curation, dimensional math, and first-principles deduction to AI for the smallest daily tasks, human cognition will face structural atrophy.
            </p>
          </div>

          <h3 className="text-base font-bold text-slate-900 pt-2">
            The Calculator Trap, Multiplied by 1,000
          </h3>
          <p>
            When pocket calculators became universal in the late 20th century, an unintended consequence took root: humanity gradually ceased performing basic mental arithmetic. Today, very few people multiply two 3-digit numbers in their head; we reach for a screen reflexively.
          </p>
          <p>
            With the generative AI boom, a far more dangerous phenomenon is unfolding. We no longer curate sentences in our minds before writing. We don't struggle to articulate nuanced arguments. We don't perform order-of-magnitude back-of-the-envelope sanity checks. When faced with any friction, we prompt ChatGPT, Claude, or Gemini.
          </p>

          <h3 className="text-base font-bold text-slate-900 pt-2">
            The Muscle Analogy
          </h3>
          <p>
            The brain operates like biological muscle tissue: neural pathways that are not regularly exerted undergo synaptic pruning. If a generation grows up outsourcing active reasoning, 10 years down the line independent critical thinking will be at a massive deficit.
          </p>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-xs">
              <Dumbbell className="w-4 h-4 text-indigo-600" />
              <span>Why We Need Resistance Training for the Mind</span>
            </div>
            <p className="text-xs text-slate-600">
              Physical gyms were invented because modern sedentary life eliminated the physical strain our ancestors endured. <strong>BrainGym is the cognitive equivalent.</strong> We deliberately place friction, time pressure, and unassisted challenges in front of you so your mental faculties remain razor sharp.
            </p>
          </div>

        </div>

        {/* Footer info */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <span>Authored by</span>
            <strong className="text-slate-800">Harshit Agarwal (@1997agarwal)</strong>
          </div>

          <button
            onClick={() => { playTick(); onClose(); }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black shadow-md transition-all uppercase tracking-wider"
          >
            Train Now
          </button>
        </div>

      </div>
    </div>
  );
};
