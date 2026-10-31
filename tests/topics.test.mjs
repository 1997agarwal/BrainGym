import test from 'node:test';
import assert from 'node:assert/strict';
import { GAME_LEVELS, getLevelsForTopic, getFermiChallenge, getLateralChallenge, getArchitectureChallenge, FERMI_CHALLENGES, LATERAL_CHALLENGES, ARCHITECTURE_CHALLENGES } from '../src/data/challenges.ts';
import { getMemoryById } from '../src/data/memoryChallenges.ts';
import { getHallucinationById } from '../src/data/hallucinations.ts';
import { TOPIC_OPTIONS } from '../src/services/storage.ts';

const ALL_TOPICS = ['everyday', 'riddles', 'business', 'tech', 'space'];

test('each topic returns only its own levels', () => {
  for (const topic of ALL_TOPICS) {
    const levels = getLevelsForTopic(topic);
    for (const level of levels) {
      assert.equal(level.topic, topic, `level ${level.levelNumber} (${level.challengeId}) leaked into ${topic}`);
    }
  }
});

test('every level belongs to exactly one topic', () => {
  const total = ALL_TOPICS.reduce((sum, t) => sum + getLevelsForTopic(t).length, 0);
  assert.equal(total, GAME_LEVELS.length);
});

test('unknown topic returns no levels', () => {
  assert.deepEqual(getLevelsForTopic('nope'), []);
});

test('topics offered in the UI all have at least one level', () => {
  for (const option of TOPIC_OPTIONS) {
    assert.ok(getLevelsForTopic(option.id).length > 0, `topic "${option.id}" is offered but empty`);
  }
});

test('empty topics tech and space are not offered in the UI', () => {
  const offered = TOPIC_OPTIONS.map(t => t.id);
  assert.ok(!offered.includes('tech'));
  assert.ok(!offered.includes('space'));
});

test('every level challengeId resolves to a real challenge of its discipline', () => {
  const fermiIds = new Set(FERMI_CHALLENGES.map(c => c.id));
  const lateralIds = new Set(LATERAL_CHALLENGES.map(c => c.id));
  const archIds = new Set(ARCHITECTURE_CHALLENGES.map(c => c.id));
  for (const level of GAME_LEVELS) {
    const id = level.challengeId;
    let found;
    switch (level.discipline) {
      case 'fermi': found = fermiIds.has(id); break;
      case 'lateral': found = lateralIds.has(id); break;
      case 'architecture': found = archIds.has(id); break;
      case 'hunter': found = Boolean(getHallucinationById(id)); break;
      case 'memory': found = Boolean(getMemoryById(id)); break;
      default: found = false;
    }
    assert.ok(found, `level ${level.levelNumber}: ${level.discipline} challengeId "${id}" does not resolve`);
  }
});

test('lookup helpers return the requested challenge, not the index-0 fallback', () => {
  for (const level of GAME_LEVELS) {
    if (level.discipline === 'fermi') assert.equal(getFermiChallenge(level.challengeId).id, level.challengeId);
    if (level.discipline === 'lateral') assert.equal(getLateralChallenge(level.challengeId).id, level.challengeId);
    if (level.discipline === 'architecture') assert.equal(getArchitectureChallenge(level.challengeId).id, level.challengeId);
  }
});
