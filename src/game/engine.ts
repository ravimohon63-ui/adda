import { CHARACTERS, NUDGE_INTERJECTIONS, DIALOGUE_LINES } from './characters';
import { nextRandom } from './rng';
import { LEVELS, TOPIC_MAP } from './topics';
import {
  CharacterDef,
  CharacterId,
  GameState,
  NudgeOption,
  SpeechLine,
} from './types';

export const MAX_TEA_SECONDS = 90;
export const DRIFT_INTERVAL_SECONDS = 4;
export const NUDGE_COOLDOWN_SECONDS = 6;
export const NUDGE_TEA_COST_SECONDS = 5;
export const NUDGE_WEIGHT_BONUS = 3;
export const RESIST_CHANCE = 0.4;

export function isPetTopic(character: CharacterDef, topicId: string): boolean {
  const topic = TOPIC_MAP[topicId];
  if (!topic) return false;
  return (
    character.petTopicIds.includes(topicId) ||
    character.petClusters.includes(topic.cluster)
  );
}

/**
 * Picks the next speaker given a topic and current speaker index.
 * Prefers a character whose pet topics match `topicId` (choosing someone else first if multiple match,
 * otherwise round-robin from currentSpeakerIdx).
 */
export function chooseSpeakerForTopic(
  topicId: string,
  currentSpeakerIdx: number
): number {
  const n = CHARACTERS.length;
  // Check other speakers starting from (current + 1) in round-robin order for a pet-topic match
  for (let offset = 1; offset <= n; offset++) {
    const idx = (currentSpeakerIdx + offset) % n;
    if (isPetTopic(CHARACTERS[idx], topicId)) {
      return idx;
    }
  }
  // No pet-topic match: strict round-robin
  return (currentSpeakerIdx + 1) % n;
}

export function pickSpeechLine(
  characterId: CharacterId,
  topicId: string,
  rngState: number
): { line: SpeechLine; nextRngState: number } {
  const lines = DIALOGUE_LINES[characterId]?.[topicId];
  if (!lines || lines.length === 0) {
    return {
      line: { bn: 'চা ঠান্ডা হয়ে যাচ্ছে রে ভাই!', en: 'The tea is getting cold!' },
      nextRngState: rngState,
    };
  }
  if (lines.length === 1) {
    return { line: lines[0], nextRngState: rngState };
  }
  const { value, nextState } = nextRandom(rngState);
  const idx = Math.floor(value * lines.length) % lines.length;
  return { line: lines[idx], nextRngState: nextState };
}

export function buildNudgeOptions(
  currentTopicId: string,
  rngState: number
): { options: NudgeOption[]; nextRngState: number } {
  const node = TOPIC_MAP[currentTopicId];
  if (!node) return { options: [], nextRngState: rngState };

  // Up to 3 neighbouring topics
  const edges = [...node.edges].slice(0, 3);
  let state = rngState;

  const options: NudgeOption[] = edges.map((edgeId, idx) => {
    const target = TOPIC_MAP[edgeId];
    const r = nextRandom(state + idx * 17);
    state = r.nextState;
    const interjIdx =
      Math.floor(r.value * NUDGE_INTERJECTIONS.length) % NUDGE_INTERJECTIONS.length;
    const interj = NUDGE_INTERJECTIONS[interjIdx];
    return {
      topicId: edgeId,
      interjectionBn: interj.bn,
      interjectionEn: interj.en,
      topicBn: target.bn,
      topicEn: target.en,
    };
  });

  return { options, nextRngState: state };
}

export function createInitialGameState(levelId: number): GameState {
  const level = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
  let rngState = level.seed;

  const startSpeakerIdx = chooseSpeakerForTopic(level.startTopicId, 3);
  const startChar = CHARACTERS[startSpeakerIdx];
  const linePick = pickSpeechLine(startChar.id, level.startTopicId, rngState);
  rngState = linePick.nextRngState;

  const nudgesPick = buildNudgeOptions(level.startTopicId, rngState);
  rngState = nudgesPick.nextRngState;

  return {
    levelId: level.id,
    seed: level.seed,
    rngState,
    status: 'playing',
    currentTopicId: level.startTopicId,
    targetTopicId: level.targetTopicId,
    currentSpeakerIdx: startSpeakerIdx,
    currentLine: linePick.line,
    trail: [level.startTopicId],
    teaSeconds: MAX_TEA_SECONDS,
    maxTeaSeconds: MAX_TEA_SECONDS,
    driftElapsed: 0,
    driftInterval: DRIFT_INTERVAL_SECONDS,
    nudgeCooldown: 0,
    maxNudgeCooldown: NUDGE_COOLDOWN_SECONDS,
    pendingNudgeBonus: {},
    nudgeOptions: nudgesPick.options,
    lastNudgeFeedback: null,
    speakerAnimMood: 'talking',
    annoyedTimer: 0,
    nudgesUsed: 0,
    nudgesIgnored: 0,
  };
}

export function performDrift(state: GameState): GameState {
  if (state.status !== 'playing') return state;

  const node = TOPIC_MAP[state.currentTopicId];
  if (!node || node.edges.length === 0) return state;

  // Calculate edge weights: base 1, x2 if the designated next speaker has pet-topic match, plus any pending nudge bonus
  const weights = node.edges.map((edgeId) => {
    const candidateSpeakerIdx = chooseSpeakerForTopic(
      edgeId,
      state.currentSpeakerIdx
    );
    const candidateSpeaker = CHARACTERS[candidateSpeakerIdx];
    const baseWeight = isPetTopic(candidateSpeaker, edgeId) ? 2 : 1;
    const bonus = state.pendingNudgeBonus[edgeId] ?? 0;
    return baseWeight + bonus;
  });

  const totalWeight = weights.reduce((acc, w) => acc + w, 0);
  const r = nextRandom(state.rngState);
  let rngState = r.nextState;
  let roll = r.value * totalWeight;

  let chosenEdgeId = node.edges[node.edges.length - 1];
  for (let i = 0; i < node.edges.length; i++) {
    roll -= weights[i];
    if (roll <= 0) {
      chosenEdgeId = node.edges[i];
      break;
    }
  }

  const nextSpeakerIdx = chooseSpeakerForTopic(
    chosenEdgeId,
    state.currentSpeakerIdx
  );
  const nextSpeaker = CHARACTERS[nextSpeakerIdx];
  const linePick = pickSpeechLine(nextSpeaker.id, chosenEdgeId, rngState);
  rngState = linePick.nextRngState;

  const nudgesPick = buildNudgeOptions(chosenEdgeId, rngState);
  rngState = nudgesPick.nextRngState;

  const nextTrail = [...state.trail, chosenEdgeId];
  const reachedTarget = chosenEdgeId === state.targetTopicId;

  return {
    ...state,
    rngState,
    status: reachedTarget ? 'won' : 'playing',
    currentTopicId: chosenEdgeId,
    currentSpeakerIdx: nextSpeakerIdx,
    currentLine: linePick.line,
    trail: nextTrail,
    driftElapsed: 0,
    pendingNudgeBonus: {},
    nudgeOptions: nudgesPick.options,
    speakerAnimMood: 'talking',
    annoyedTimer: 0,
  };
}

export function applyNudge(
  state: GameState,
  optionIndex: number,
  nowMs: number = Date.now()
): GameState {
  if (state.status !== 'playing') return state;
  if (state.nudgeCooldown > 0) return state;
  const option = state.nudgeOptions[optionIndex];
  if (!option) return state;

  const nextTea = Math.max(0, state.teaSeconds - NUDGE_TEA_COST_SECONDS);
  if (nextTea <= 0) {
    return {
      ...state,
      teaSeconds: 0,
      status: 'lost',
      nudgesUsed: state.nudgesUsed + 1,
    };
  }

  const currentSpeaker = CHARACTERS[state.currentSpeakerIdx];
  const petMatch = isPetTopic(currentSpeaker, option.topicId);
  let rngState = state.rngState;
  let ignored = false;

  if (!petMatch) {
    const r = nextRandom(rngState);
    rngState = r.nextState;
    if (r.value < RESIST_CHANCE) {
      ignored = true;
    }
  }

  const nextBonus = { ...state.pendingNudgeBonus };
  if (!ignored) {
    nextBonus[option.topicId] =
      (nextBonus[option.topicId] ?? 0) + NUDGE_WEIGHT_BONUS;
  }

  return {
    ...state,
    rngState,
    teaSeconds: nextTea,
    nudgeCooldown: state.maxNudgeCooldown,
    pendingNudgeBonus: nextBonus,
    lastNudgeFeedback: {
      type: ignored ? 'ignored' : 'accepted',
      speakerId: currentSpeaker.id,
      topicId: option.topicId,
      timestamp: nowMs,
    },
    speakerAnimMood: ignored ? 'annoyed' : 'talking',
    annoyedTimer: ignored ? 2.0 : 0,
    nudgesUsed: state.nudgesUsed + 1,
    nudgesIgnored: state.nudgesIgnored + (ignored ? 1 : 0),
  };
}

export function tickGameState(state: GameState, rawDt: number): GameState {
  if (state.status !== 'playing') return state;
  const dt = Math.min(Math.max(rawDt, 0), 0.1);

  const nextTea = Math.max(0, state.teaSeconds - dt);
  if (nextTea <= 0) {
    return {
      ...state,
      teaSeconds: 0,
      status: 'lost',
    };
  }

  const nextCooldown = Math.max(0, state.nudgeCooldown - dt);
  const nextAnnoyedTimer = Math.max(0, state.annoyedTimer - dt);
  const nextAnimMood =
    nextAnnoyedTimer > 0
      ? 'annoyed'
      : state.driftElapsed + dt < 2.2
        ? 'talking'
        : 'idle';

  const nextDriftElapsed = state.driftElapsed + dt;
  const updated: GameState = {
    ...state,
    teaSeconds: nextTea,
    nudgeCooldown: nextCooldown,
    annoyedTimer: nextAnnoyedTimer,
    speakerAnimMood: nextAnimMood,
    driftElapsed: nextDriftElapsed,
  };

  if (nextDriftElapsed >= state.driftInterval) {
    return performDrift(updated);
  }

  return updated;
}

export function calculateScore(teaSecondsRemaining: number): number {
  return Math.max(0, Math.round(teaSecondsRemaining) * 10);
}
