import { FermiChallenge, LateralChallenge, ArchitectureChallenge, ArchitectureOption } from '../data/challenges';

export interface FermiEvaluationResult {
  totalScore: number;
  accuracyScore: number;
  decompositionScore: number;
  sanityScore: number;
  ordersOfMagnitudeOff: number;
  factorError: number;
  grade: 'Grandmaster Estimator' | 'Senior Estimator' | 'Sharp Ballpark' | 'Rough Intuition' | 'Disoriented';
  critique: string;
  comparisonText: string;
  socraticDiagnosis: string;
  mentalModel: string;
  correctiveGuidance: string;
  canRetry: boolean;
}

export interface LateralQuestionResult {
  answer: 'YES' | 'NO' | 'IRRELEVANT' | 'SOLVED';
  arbiterNote: string;
  isCoreBreakthrough: boolean;
}

export interface LateralFinalResult {
  totalScore: number;
  deductionEfficiencyScore: number;
  accuracyScore: number;
  hypothesisCoverageScore: number;
  grade: 'Sherlockian Deduction' | 'Sharp Investigator' | 'Methodical Detective' | 'Speculative Guess';
  critique: string;
  isCorrect: boolean;
  socraticDiagnosis: string;
  mentalModel: string;
  correctiveGuidance: string;
  canRetry: boolean;
}

export interface ArchitectureRadarScores {
  constraintAdherence: number;
  tradeoffDepth: number;
  failureModeAnticipation: number;
  operationalPragmatism: number;
  synthesis: number;
}

export interface ArchitectureEvaluationResult {
  totalScore: number;
  radarScores: ArchitectureRadarScores;
  grade: 'Distinguished Architect' | 'Staff Architect' | 'Senior Engineer' | 'Junior Speccer';
  critique: string;
  alignmentWithExpert: string;
  socraticDiagnosis: string;
  mentalModel: string;
  correctiveGuidance: string;
  canRetry: boolean;
}

/**
 * Deterministic Fermi speed drill evaluator
 */
export function evaluateFermi(
  userEstimate: number,
  assumptions: string[],
  challenge: FermiChallenge
): FermiEvaluationResult {
  const target = challenge.targetValue;
  if (userEstimate <= 0 || isNaN(userEstimate)) {
    return {
      totalScore: 0,
      accuracyScore: 0,
      decompositionScore: 0,
      sanityScore: 0,
      ordersOfMagnitudeOff: 99,
      factorError: 999,
      grade: 'Disoriented',
      critique: 'Estimate was zero, negative, or invalid. In a Fermi estimation, you must commit to a positive physical order of magnitude.',
      comparisonText: `Target was ${challenge.displayTarget}.`,
      socraticDiagnosis: 'Your estimate was non-positive or empty. Physical dimensions require committing to a tangible scale.',
      mentalModel: challenge.socraticLesson || 'Dimensional Analysis: Always ground your reasoning in positive non-zero physical units.',
      correctiveGuidance: 'Enter a positive order-of-magnitude number and test your assumptions.',
      canRetry: true
    };
  }

  const factorError = Math.max(userEstimate / target, target / userEstimate);
  const log10User = Math.log10(userEstimate);
  const log10Target = Math.log10(target);
  const ordersOfMagnitudeOff = Math.abs(log10User - log10Target);

  // Accuracy Score (0 - 50 pts)
  let accuracyScore = 0;
  if (factorError <= 1.5) {
    accuracyScore = 50;
  } else if (factorError <= 3.0) {
    accuracyScore = 44 + Math.round((3.0 - factorError) * 4);
  } else if (factorError <= 10.0) {
    accuracyScore = 30 + Math.round((10.0 - factorError) * 2);
  } else if (factorError <= 50.0) {
    accuracyScore = 15 + Math.round((50.0 - factorError) * 0.3);
  } else if (factorError <= 100.0) {
    accuracyScore = Math.max(5, Math.round(15 - (factorError - 50) * 0.2));
  } else {
    accuracyScore = 0;
  }

  // Decomposition Score (0 - 30 pts)
  const validSteps = assumptions.filter((a: string) => a.trim().length > 10);
  let decompositionScore = Math.min(30, validSteps.length * 8);
  const hasNumbers = assumptions.some((a: string) => /\d+/.test(a));
  if (hasNumbers && decompositionScore > 0) {
    decompositionScore = Math.min(30, decompositionScore + 6);
  }

  // Sanity Score (0 - 20 pts)
  let sanityScore = 20;
  if (ordersOfMagnitudeOff > 1.0) {
    sanityScore = Math.max(0, Math.round(20 - (ordersOfMagnitudeOff - 1.0) * 10));
  }

  const totalScore = Math.min(100, accuracyScore + decompositionScore + sanityScore);

  let grade: FermiEvaluationResult['grade'] = 'Rough Intuition';
  if (totalScore >= 90) grade = 'Grandmaster Estimator';
  else if (totalScore >= 75) grade = 'Senior Estimator';
  else if (totalScore >= 55) grade = 'Sharp Ballpark';
  else if (totalScore >= 35) grade = 'Rough Intuition';
  else grade = 'Disoriented';

  let critique = '';
  let socraticDiagnosis = '';
  let mentalModel = challenge.socraticLesson || 'Dimensional Analysis: Break the unmeasurable down into 2-3 observable base rates.';
  let correctiveGuidance = '';
  let canRetry = false;

  if (factorError <= 1.8) {
    critique = `Brilliant estimation! You landed within ${factorError.toFixed(1)}x of the ground truth benchmark. Your intuition on the underlying base rates closely mimics real-world demographics.`;
    socraticDiagnosis = `Outstanding first-principles calibration! Your assumptions on base scales and throughput aligned remarkably close to ground truth reality.`;
    correctiveGuidance = `You have mastered this dimensional problem. Ready to advance to harder scales!`;
    canRetry = false;
  } else if (ordersOfMagnitudeOff <= 1.0) {
    critique = `Solid order-of-magnitude intuition! You are off by only ${ordersOfMagnitudeOff.toFixed(1)} orders of magnitude (${factorError.toFixed(1)}x factor). With slightly tighter calibrations on turnover frequency, this is senior-level back-of-the-envelope modeling.`;
    socraticDiagnosis = `You found the right physical ballpark (${factorError.toFixed(1)}x factor), but your assumptions drifted in early decomposition. A minor 1.5x over-estimate in step 1 compounded with a 2x error in step 2 to swing your final number.`;
    correctiveGuidance = `Coach Clue: Check your unit conversions or baseline volume. Step 1 reference: "${challenge.sampleDecomposition[0]?.step || 'Base population/volume'}". Refine your steps and test your adjusted calculation!`;
    canRetry = true;
  } else {
    critique = `You are off by ${ordersOfMagnitudeOff.toFixed(1)} orders of magnitude (${factorError.toFixed(0)}x). Notice how compounding slight over- or under-estimates in earlier stages exponentially skews the final product. Inspect the canonical decomposition below to calibrate your baseline.`;
    socraticDiagnosis = `Your estimate diverged by ${ordersOfMagnitudeOff.toFixed(1)} orders of magnitude (${factorError.toFixed(0)}x error). This classic cognitive error occurs when anchoring on extreme outliers or mixing unit scales (e.g. bits vs bytes, daily vs annual throughput).`;
    correctiveGuidance = `Coach Intervention: Start from the absolute simplest physical anchor: "${challenge.hints[0] || 'Anchor on base population, then apply conservative daily conversion.'}" Adjust your order of magnitude and refine!`;
    canRetry = true;
  }

  const comparisonText = `Your estimate: ${userEstimate.toLocaleString()} ${challenge.unit} vs Ground Truth: ${challenge.displayTarget}`;

  return {
    totalScore,
    accuracyScore,
    decompositionScore,
    sanityScore,
    ordersOfMagnitudeOff,
    factorError,
    grade,
    critique,
    comparisonText,
    socraticDiagnosis,
    mentalModel,
    correctiveGuidance,
    canRetry
  };
}

/**
 * Deterministic Arbiter for Lateral Thinking questions
 */
export function evaluateLateralQuestion(
  userQuestion: string,
  challenge: LateralChallenge
): LateralQuestionResult {
  const normalized = userQuestion.toLowerCase().trim();

  // Check if question asks about the solution directly
  const solutionTerms = challenge.coreInsight.toLowerCase().split(/\s+/).filter((w: string) => w.length > 3);
  const matchedSolutionTerms = solutionTerms.filter((term: string) => normalized.includes(term));
  if (matchedSolutionTerms.length >= 2) {
    return {
      answer: 'SOLVED',
      arbiterNote: `Breakthrough! You have uncovered the core mechanism: ${challenge.coreInsight}`,
      isCoreBreakthrough: true
    };
  }

  // Match against canonical question bank
  for (const entry of challenge.canonicalQuestions) {
    const hits = entry.keywords.filter((kw: string) => normalized.includes(kw.toLowerCase()));
    if (hits.length > 0) {
      return {
        answer: entry.answer,
        arbiterNote: entry.explanation,
        isCoreBreakthrough: entry.answer === 'YES'
      };
    }
  }

  // Heuristic fallbacks for common question patterns
  if (normalized.includes('weather') || normalized.includes('day of week') || normalized.includes('name')) {
    return {
      answer: 'IRRELEVANT',
      arbiterNote: 'This detail has no bearing on resolving the paradox.',
      isCoreBreakthrough: false
    };
  }

  if (normalized.includes('murder') || normalized.includes('kill') || normalized.includes('suicide') || normalized.includes('poison')) {
    return {
      answer: 'NO',
      arbiterNote: 'No crime, murder, or direct intentional violence of that sort occurred.',
      isCoreBreakthrough: false
    };
  }

  // Default to neutral Irrelevant guidance
  return {
    answer: 'IRRELEVANT',
    arbiterNote: 'The Arbiter deems this line of inquiry irrelevant to the central mystery. Focus on physical objects, location constraints, and primary cause of events.',
    isCoreBreakthrough: false
  };
}

/**
 * Evaluates the player's final hypothesis in Lateral Thinking
 */
export function evaluateLateralHypothesis(
  hypothesis: string,
  questionCount: number,
  challenge: LateralChallenge
): LateralFinalResult {
  const normalized = hypothesis.toLowerCase();
  
  const keyTokens = challenge.coreInsight
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter((t: string) => t.length > 3 && !['that', 'this', 'with', 'from', 'were', 'have', 'been'].includes(t));

  let matchedTokens = 0;
  keyTokens.forEach((token: string) => {
    if (normalized.includes(token)) matchedTokens++;
  });

  const coverageRatio = keyTokens.length > 0 ? matchedTokens / keyTokens.length : 0;
  const isCorrect = coverageRatio >= 0.35 || normalized.includes(challenge.coreInsight.toLowerCase());

  // Deduction Efficiency (40 pts)
  let deductionEfficiencyScore = 40;
  if (questionCount > 12) deductionEfficiencyScore = 15;
  else if (questionCount > 8) deductionEfficiencyScore = 25;
  else if (questionCount > 4) deductionEfficiencyScore = 35;

  // Accuracy & Coverage (60 pts)
  const accuracyScore = isCorrect ? 35 : Math.round(coverageRatio * 25);
  const hypothesisCoverageScore = isCorrect ? 25 : Math.round(coverageRatio * 15);

  const totalScore = Math.min(100, deductionEfficiencyScore + accuracyScore + hypothesisCoverageScore);

  let grade: LateralFinalResult['grade'] = 'Speculative Guess';
  if (totalScore >= 85) grade = 'Sherlockian Deduction';
  else if (totalScore >= 70) grade = 'Sharp Investigator';
  else if (totalScore >= 50) grade = 'Methodical Detective';

  let critique = '';
  let socraticDiagnosis = '';
  let mentalModel = challenge.socraticLesson || 'Assumption Inversion: List every "obvious" premise you took for granted, then ask what happens if the opposite is true.';
  let correctiveGuidance = '';
  let canRetry = false;

  if (isCorrect) {
    critique = `Outstanding deduction! You cracked the conundrum in ${questionCount} questions. You saw through the misleading cognitive framing and pinpointed the core reality: ${challenge.solution}`;
    socraticDiagnosis = `Superb lateral breakthrough! You dismantled the red-herring premise and traced the anomaly back to its actual physical/system origin.`;
    correctiveGuidance = `Core mechanism deduced: "${challenge.coreInsight}". Your intuition pierced the cognitive illusion.`;
    canRetry = false;
  } else {
    critique = `Not quite there. While you probed several angles, you didn't quite capture the critical twist: ${challenge.solution}`;
    socraticDiagnosis = `Cognitive Framing Trap: You assumed standard baseline conditions. Notice what you assumed without proof: Is the obstacle physical? Was the timeline continuous? Did the obvious cause actually happen?`;
    correctiveGuidance = `Coach Clue: ${challenge.hints[0] || 'Ask questions that test the environment and unstated physical constraints.'} Don't give up—refine your hypothesis and submit again!`;
    canRetry = true;
  }

  return {
    totalScore,
    deductionEfficiencyScore,
    accuracyScore,
    hypothesisCoverageScore,
    grade,
    critique,
    isCorrect,
    socraticDiagnosis,
    mentalModel,
    correctiveGuidance,
    canRetry
  };
}

/**
 * Architecture Trade-off Showdown Evaluator
 */
export function evaluateArchitecture(
  selectedOptionId: string,
  rationale: string,
  pros: string[],
  cons: string[],
  failureModes: string,
  challenge: ArchitectureChallenge
): ArchitectureEvaluationResult {
  const chosenOption = challenge.options.find((o: ArchitectureOption) => o.id === selectedOptionId);
  const rationaleLength = rationale.trim().length;
  const failureLength = failureModes.trim().length;
  const validPros = pros.filter((p: string) => p.trim().length > 5);
  const validCons = cons.filter((c: string) => c.trim().length > 5);

  // 1. Constraint Adherence (0 - 20)
  let constraintAdherence = 10;
  if (rationaleLength > 100) constraintAdherence += 5;
  const mentionsConstraints = challenge.scaleAndConstraints.constraints.some((c: string) => 
    rationale.toLowerCase().includes(c.split(' ')[0].toLowerCase())
  );
  if (mentionsConstraints) constraintAdherence += 5;

  // 2. Tradeoff Depth (0 - 20)
  let tradeoffDepth = Math.min(20, (validPros.length + validCons.length) * 4);
  if (validCons.length === 0) {
    tradeoffDepth = Math.min(tradeoffDepth, 8);
  }

  // 3. Failure Mode Anticipation (0 - 20)
  let failureModeAnticipation = 8;
  if (failureLength > 80) failureModeAnticipation = 16;
  if (failureLength > 150) failureModeAnticipation = 20;

  // 4. Operational Pragmatism (0 - 20)
  let operationalPragmatism = 12;
  const mentionsOps = /(monitoring|latency|cpu|battery|backoff|retry|circuit|memory|cost|buffer|queue)/i.test(rationale + ' ' + failureModes);
  if (mentionsOps) operationalPragmatism = 18;
  if (rationaleLength > 200) operationalPragmatism = 20;

  // 5. Synthesis & Decisiveness (0 - 20)
  let synthesis = 14;
  if (chosenOption) synthesis += 4;
  if (validPros.length > 0 && validCons.length > 0 && failureLength > 40) synthesis = 20;

  const totalScore = Math.min(100, constraintAdherence + tradeoffDepth + failureModeAnticipation + operationalPragmatism + synthesis);

  let grade: ArchitectureEvaluationResult['grade'] = 'Junior Speccer';
  if (totalScore >= 88) grade = 'Distinguished Architect';
  else if (totalScore >= 75) grade = 'Staff Architect';
  else if (totalScore >= 60) grade = 'Senior Engineer';

  let socraticDiagnosis = '';
  let mentalModel = challenge.socraticLesson || 'No Free Lunches: Every architectural decision is a loan borrowed against future operational complexity.';
  let correctiveGuidance = '';
  let canRetry = totalScore < 80;

  if (totalScore >= 80) {
    socraticDiagnosis = `Pragmatic Trade-off Mastery! You respected hard operational limits, surfaced necessary compromises, and avoided single-point-of-failure fallacies.`;
    correctiveGuidance = `Industry consensus: "${challenge.expertVerdict}". Your design stands on firm engineering grounding.`;
  } else {
    socraticDiagnosis = `Incomplete Failure Boundary: ${
      validCons.length === 0
        ? 'You presented an ideal scenario with zero operational cons. Production networks will quickly expose unmodeled failure modes.'
        : 'Your defense lacked specific mitigation for high-concurrency contention or cascading partition recovery.'
    }`;
    correctiveGuidance = `Coach Intervention: Watch out for this classic anti-pattern: "${challenge.antiPattern}". Strengthen your failure modes, detail operational tradeoffs, and re-defend!`;
  }

  const critique = `Your architectural defense for "${chosenOption?.name || 'Selected Option'}" earned a score of ${totalScore}/100. ${
    validCons.length > 0 ? 'You demonstrated strong engineering maturity by openly surfacing key operational drawbacks.' : 'Warning: An architect who claims a design has no cons is setting up an outage.'
  } Notice how your analysis compares to the industry consensus verdict below.`;

  return {
    totalScore,
    radarScores: {
      constraintAdherence,
      tradeoffDepth,
      failureModeAnticipation,
      operationalPragmatism,
      synthesis
    },
    grade,
    critique,
    alignmentWithExpert: challenge.expertVerdict,
    socraticDiagnosis,
    mentalModel,
    correctiveGuidance,
    canRetry
  };
}

/**
 * Optional BYOK Live AI Arbiter via client-side fetch (Gemini / OpenAI compatible)
 */
export async function callLiveAIArbiter(
  systemPrompt: string,
  userMessage: string,
  apiKey: string,
  provider: 'gemini' | 'openai' = 'gemini'
): Promise<string | null> {
  if (!apiKey || apiKey.trim().length === 0) return null;

  try {
    if (provider === 'gemini') {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: `${systemPrompt}\n\nUser Input:\n${userMessage}` }
              ]
            }
          ]
        })
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
    } else {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userMessage }
          ],
          max_tokens: 300
        })
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data?.choices?.[0]?.message?.content || null;
    }
  } catch (err) {
    console.warn('Live AI Arbiter network error, falling back to offline deterministic arbiter.', err);
    return null;
  }
}
