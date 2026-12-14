export type ScreenId =
  | 'title'
  | 'howto'
  | 'levels'
  | 'game'
  | 'result'
  | 'assets';

export type ClusterId =
  | 'cricket'
  | 'nostalgia'
  | 'food'
  | 'gossip'
  | 'ideas';

export type CharacterId = 'shamim' | 'kabir' | 'rahim' | 'dulal';

export type MoodId = 'suspicious' | 'excited' | 'nostalgic' | 'grumpy';

export type LanguageMode = 'both' | 'bn' | 'en';

export interface TopicNode {
  id: string;
  bn: string;
  en: string;
  cluster: ClusterId;
  edges: string[];
}

export interface SpeechLine {
  bn: string;
  en: string;
}

export interface CharacterDef {
  id: CharacterId;
  name: string;
  nameBn: string;
  priceTag: string;
  roleTitle: string;
  defaultMood: MoodId;
  moodSticker: string;
  petClusters: ClusterId[];
  petTopicIds: string[];
  assetId: string;
  talkAssetId: string;
  annoyedAssetId: string;
  seedOffset: number;
}

export interface LevelDef {
  id: number;
  title: string;
  titleBn: string;
  subtitle: string;
  startTopicId: string;
  targetTopicId: string;
  expectedShortestPath: number;
  seed: number;
  badgeText: string;
}

export interface NudgeOption {
  topicId: string;
  interjectionBn: string;
  interjectionEn: string;
  topicBn: string;
  topicEn: string;
}

export type NudgeFeedback =
  | { type: 'accepted'; speakerId: CharacterId; topicId: string; timestamp: number }
  | { type: 'ignored'; speakerId: CharacterId; topicId: string; timestamp: number };

export interface GameState {
  levelId: number;
  seed: number;
  rngState: number;
  status: 'playing' | 'paused' | 'won' | 'lost';
  currentTopicId: string;
  targetTopicId: string;
  currentSpeakerIdx: number;
  currentLine: SpeechLine;
  trail: string[];
  teaSeconds: number;
  maxTeaSeconds: number;
  driftElapsed: number;
  driftInterval: number;
  nudgeCooldown: number;
  maxNudgeCooldown: number;
  pendingNudgeBonus: Record<string, number>;
  nudgeOptions: NudgeOption[];
  lastNudgeFeedback: NudgeFeedback | null;
  speakerAnimMood: 'idle' | 'talking' | 'annoyed';
  annoyedTimer: number;
  nudgesUsed: number;
  nudgesIgnored: number;
}

export interface LevelProgress {
  completed: boolean;
  bestScore: number;
  bestRemainingTea: number;
}

export type ProgressMap = Record<number, LevelProgress>;
