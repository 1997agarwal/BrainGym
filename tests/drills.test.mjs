import test from 'node:test';
import assert from 'node:assert/strict';

// Core Fermi scoring algorithm test
function scoreFermiEstimate(userEstimate, actualValue) {
  if (userEstimate <= 0 || actualValue <= 0) return 0;
  const logDiff = Math.abs(Math.log10(userEstimate) - Math.log10(actualValue));
  
  if (logDiff <= 0.25) return 100; // Within ~75% - 130%
  if (logDiff <= 0.5) return 85;  // Same order of magnitude
  if (logDiff <= 1.0) return 65;  // Within 1 order of magnitude (10x)
  if (logDiff <= 2.0) return 40;  // Within 2 orders of magnitude (100x)
  return 15;
}

// Hallucination Hunter evaluation algorithm
function evaluateHallucinationAudit(userSelectedIndices, actualCorruptedIndices) {
  const selectedSet = new Set(userSelectedIndices);
  const actualSet = new Set(actualCorruptedIndices);

  let truePositives = 0;
  let falsePositives = 0;

  for (const idx of selectedSet) {
    if (actualSet.has(idx)) {
      truePositives += 1;
    } else {
      falsePositives += 1;
    }
  }

  const recall = actualSet.size > 0 ? truePositives / actualSet.size : 1;
  const precision = (truePositives + falsePositives) > 0 ? truePositives / (truePositives + falsePositives) : 0;
  const f1 = (precision + recall) > 0 ? (2 * precision * recall) / (precision + recall) : 0;
  const finalScore = Math.round(f1 * 100);

  return { precision, recall, finalScore };
}

// Memory Fortress sequence matching
function evaluateMemorySequence(userSequence, originalSequence) {
  if (userSequence.length === 0 || originalSequence.length === 0) return 0;
  let matches = 0;
  const len = Math.min(userSequence.length, originalSequence.length);
  for (let i = 0; i < len; i++) {
    if (userSequence[i] === originalSequence[i]) {
      matches += 1;
    }
  }
  return Math.round((matches / originalSequence.length) * 100);
}

test('BrainGym Cognitive Resistance Drill Algorithms', async (t) => {
  await t.test('scores exact or near Fermi estimates with maximum score', () => {
    // Actual: 50,000 pianos in Chicago, User estimate: 45,000
    const scoreNear = scoreFermiEstimate(45000, 50000);
    assert.equal(scoreNear, 100);

    // User estimate: 120,000 (logDiff ~0.38 <= 0.5)
    const scoreModerate = scoreFermiEstimate(120000, 50000);
    assert.equal(scoreModerate, 85);

    // User estimate: 200,000 (logDiff ~0.60 <= 1.0)
    const scoreOrder = scoreFermiEstimate(200000, 50000);
    assert.equal(scoreOrder, 65);

    // User estimate: 2,000,000 (logDiff ~1.60 <= 2.0)
    const scoreOff = scoreFermiEstimate(2000000, 50000);
    assert.equal(scoreOff, 40);
  });

  await t.test('evaluates Hallucination Hunter precision & recall', () => {
    // Statement indices 1 and 3 are subtle AI hallucinations
    const actualCorrupted = [1, 3];
    
    // User correctly spots both with zero false alarms
    const perfectAudit = evaluateHallucinationAudit([1, 3], actualCorrupted);
    assert.equal(perfectAudit.finalScore, 100);
    assert.equal(perfectAudit.precision, 1.0);

    // User spots index 1, misses index 3
    const partialAudit = evaluateHallucinationAudit([1], actualCorrupted);
    assert.equal(partialAudit.recall, 0.5);
    assert.equal(partialAudit.finalScore, 67); // F1 ~0.67
  });

  await t.test('evaluates Memory Fortress spatial sequence recall', () => {
    const original = ['ALPHA', 'SIGMA', 'DELTA', 'OMEGA'];
    
    // Exact recall
    assert.equal(evaluateMemorySequence(['ALPHA', 'SIGMA', 'DELTA', 'OMEGA'], original), 100);

    // 2 out of 4 correct
    assert.equal(evaluateMemorySequence(['ALPHA', 'SIGMA', 'BETA', 'GAMMA'], original), 50);
  });
});
