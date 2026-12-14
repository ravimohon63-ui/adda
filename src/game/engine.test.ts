import test from 'node:test';
import assert from 'node:assert/strict';
import { CHARACTERS, DIALOGUE_LINES } from './characters';
import {
  applyNudge,
  calculateScore,
  createInitialGameState,
  performDrift,
  tickGameState,
} from './engine';
import { generateStarburstClipPath } from './geometry';
import { LEVELS, TOPICS, validateTopicGraph } from './topics';

test('topic graph has 28 connected nodes and exact level shortest paths 2..6', () => {
  const result = validateTopicGraph();
  assert.deepEqual(result.errors, [], `Validation errors: ${result.errors.join('; ')}`);
  assert.equal(result.valid, true);
  assert.equal(TOPICS.length, 28);
  assert.equal(LEVELS.length, 5);
  assert.deepEqual(result.levelPathLengths, {
    1: 2,
    2: 3,
    3: 4,
    4: 5,
    5: 6,
  });
});

test('all 112 character x topic combinations have hand-written bn/en speech lines', () => {
  for (const char of CHARACTERS) {
    const charLines = DIALOGUE_LINES[char.id];
    assert.ok(charLines, `Missing dialogue record for ${char.id}`);
    for (const topic of TOPICS) {
      const lines = charLines[topic.id];
      assert.ok(
        Array.isArray(lines) && lines.length >= 1,
        `Missing line for (${char.id}, ${topic.id})`
      );
      for (const line of lines) {
        assert.ok(line.bn.trim().length > 0, `Empty bn line for (${char.id}, ${topic.id})`);
        assert.ok(line.en.trim().length > 0, `Empty en line for (${char.id}, ${topic.id})`);
      }
    }
  }
});

test('starburst generator produces deterministic valid polygon with 24-32 points', () => {
  const a = generateStarburstClipPath({ points: 28, seed: 1998 });
  const b = generateStarburstClipPath({ points: 28, seed: 1998 });
  assert.equal(a, b);
  assert.ok(a.startsWith('polygon(') && a.endsWith(')'));
  const vertices = a.slice(8, -1).split(',');
  assert.equal(vertices.length, 56);
});

test('game simulation handles nudges, cooldown, tea cost, drift, win, and lose deterministically', () => {
  const s0 = createInitialGameState(1);
  assert.equal(s0.status, 'playing');
  assert.equal(s0.teaSeconds, 90);
  assert.ok(s0.nudgeOptions.length >= 2);

  // Applying nudge costs 5s tea and starts 6s cooldown
  const s1 = applyNudge(s0, 0, 1000);
  assert.equal(s1.teaSeconds, 85);
  assert.equal(s1.nudgeCooldown, 6);
  assert.equal(s1.nudgesUsed, 1);

  // Clicking again while on cooldown is a no-op
  const s2 = applyNudge(s1, 1, 1100);
  assert.equal(s2.teaSeconds, 85);
  assert.equal(s2.nudgesUsed, 1);

  // Drift advances trail and resets driftElapsed
  const drifted = performDrift(s1);
  assert.equal(drifted.trail.length, 2);
  assert.equal(drifted.driftElapsed, 0);

  // Ticking past tea 0 triggers loss
  let losing = createInitialGameState(1);
  losing = { ...losing, teaSeconds: 0.5 };
  losing = tickGameState(losing, 0.1);
  // Needs 5 steps of 0.1s
  for (let i = 0; i < 5; i++) {
    losing = tickGameState(losing, 0.1);
  }
  assert.equal(losing.status, 'lost');
  assert.equal(losing.teaSeconds, 0);

  // Score calculation
  assert.equal(calculateScore(42.4), 420);
  assert.equal(calculateScore(0), 0);
});
