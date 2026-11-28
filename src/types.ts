import { Word } from "./data/vocabulary";

export interface UserSettings {
  theme: {
    textColor: string;
    backgroundColor: string;
    backgroundGradient: string;
    profileStyle: 'modern' | 'glass' | 'classic';
  };
  audio: {
    soundEffectsEnabled: boolean;
    backgroundMusicEnabled: boolean;
    volume: number;
  };
  profile: {
    avatarUrl: string;
    profileBackgroundUrl: string;
  };
}

export const DEFAULT_SETTINGS: UserSettings = {
  theme: {
    textColor: '#000000',
    backgroundColor: '#ffffff',
    backgroundGradient: 'none',
    profileStyle: 'modern'
  },
  audio: {
    soundEffectsEnabled: true,
    backgroundMusicEnabled: true,
    volume: 0.5
  },
  profile: {
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    profileBackgroundUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=1000'
  }
};

export interface User {
  username: string;
  progress: UserProgress;
  customWords: Word[]; // Words added by the user
  settings?: UserSettings;
}

export interface VstepQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  evidenceText?: string;
  grammarFocus?: string;
}

export interface VstepReadingPassage {
  id: number;
  title: string;
  topic: string;
  content: string;
  questions: VstepQuestion[];
}

export interface VstepListeningPart {
  id: number;
  partNumber: 1 | 2 | 3;
  title: string;
  instruction: string;
  audioText: string; // Used for speech synthesis or audio simulation
  audioUrl?: string;
  transcript: string;
  questions: VstepQuestion[];
}

export interface VstepWritingPrompt {
  id: string;
  taskType: 'task1' | 'task2';
  title: string;
  prompt: string;
  requiredWordCount: number;
  sampleBandB2: string;
  sampleBandC1: string;
  keyVocabulary: string[];
}

export interface VstepSpeakingPrompt {
  id: string;
  part: 1 | 2 | 3;
  title: string;
  description: string;
  topic?: string;
  questions?: string[];
  situation?: string;
  options?: string[];
  mindmapIdeas?: string[];
  sampleResponseB2: string;
  sampleResponseC1: string;
}

export interface VstepExam {
  id: string;
  title: string;
  year: number;
  targetLevel: 'B1' | 'B2' | 'C1' | 'All';
  description: string;
  readingPassages: VstepReadingPassage[];
  listeningParts: VstepListeningPart[];
  writingPrompts: VstepWritingPrompt[];
  speakingPrompts: VstepSpeakingPrompt[];
}

export interface WritingEvaluationResult {
  overallScore: number;
  cefrLevel: 'Below B1' | 'B1' | 'B2' | 'C1';
  wordCount: number;
  criteria: {
    taskAchievement: { score: number; comment: string };
    organization: { score: number; comment: string };
    vocabulary: { score: number; comment: string };
    grammar: { score: number; comment: string };
  };
  strengths: string[];
  weaknesses: string[];
  sentenceCorrections: {
    original: string;
    corrected: string;
    explanation: string;
  }[];
  improvedSample: string;
  advice: string;
}

export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  contentVi?: string;
  feedback?: string;
  betterAlternative?: string;
  suggestedReplies?: string[];
  timestamp: number;
}

export interface SpeakingEvaluationResult {
  score: number;
  cefrLevel: 'Below B1' | 'B1' | 'B2' | 'C1';
  feedback: string;
  correctedTranscript?: string;
  highBandSample?: string;
  usefulPhrases?: string[];
}

export interface WeaknessItem {
  id: string;
  type: 'pronunciation' | 'grammar' | 'vocabulary';
  title: string;
  description: string;
  exampleError: string;
  correction: string;
  occurredCount: number;
  lastOccurred: number;
  mastered: boolean;
}

export interface SkillScores {
  vocabulary: number; // 0-100
  grammar: number;    // 0-100
  listening: number;  // 0-100
  reading: number;    // 0-100
  speaking: number;   // 0-100
}

export interface PlacementResult {
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  overallScore: number; // 0-100
  skillScores: SkillScores;
  strengths: string[];
  weaknesses: string[];
  suggestedDailyGoal: number; // minutes, e.g. 15
  completedAt: number;
}

export interface SrsWordItem {
  wordId: number;
  interval: number; // in days
  repetitions: number;
  easeFactor: number; // default 2.5
  lastReviewed: number; // timestamp
  nextReviewDate: number; // timestamp
  lapses: number;
  state: 'new' | 'learning' | 'review' | 'mastered';
  learnedAt?: number; // First time added to library
  lastReviewGrade?: number; // 1..5
  sourceTag?: string; // e.g. 'toeic_tier_2' | 'part_drill' | 'swipe' | 'custom'
}

export type CardRarity = 'SSR' | 'SR' | 'R' | 'N';

export interface CollectibleCard {
  id: string;
  title: string;
  vietnamese: string;
  rarity: CardRarity;
  ipa: string;
  example: string;
  exampleVi: string;
  perkDesc: string;
  perkType: 'xp_boost' | 'streak_shield' | 'combo_bonus' | 'fever_duration';
  perkValue: number;
  category: 'Idioms' | 'Collocations' | 'VSTEP High-Band' | 'Mindset';
  badgeEmoji: string;
  gradient: string;
}

export type RankTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface LeaderboardEntry {
  id: string;
  username: string;
  avatarUrl: string;
  xp: number;
  tier: RankTier;
  streak: number;
  isCurrentUser?: boolean;
  equippedCardTitle?: string;
  rankDelta?: number; // +1, -2, 0
}

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  xpReward: number;
  completed: boolean;
  category: 'session' | 'blitz' | 'stories' | 'weakness';
}

export type LearningTrack = 'toeic' | 'vstep' | 'general';
export type ToeicTargetScore = 450 | 600 | 750 | 850 | 990;
export type ToeicTierLevel = 1 | 2 | 3 | 4 | 5;
export type ToeicPartNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type ToeicAccent = 'US' | 'UK' | 'AU' | 'CA';
export type ToeicTrapType =
  | 'word_form'
  | 'homophone'
  | 'tense_voice'
  | 'paraphrase_miss'
  | 'inference_error'
  | 'preposition_conj'
  | 'vocab_meaning'
  | 'indirect_response';

export interface ToeicPartPerformance {
  attempted: number;
  correct: number;
  avgTimeSec: number;
}

export interface ToeicExamHistoryItem {
  examId: string;
  examTitle: string;
  mode: 'mini' | 'full' | 'diagnostic';
  strictMode: boolean;
  date: number;
  listeningRaw: number;
  listeningTotal: number;
  readingRaw: number;
  readingTotal: number;
  listeningScore: number; // 5-495
  readingScore: number; // 5-495
  totalScore: number; // 10-990
  readingTimeSpentSec: number;
  partBreakdown: Record<ToeicPartNumber, { correct: number; total: number; avgTimeSec: number }>;
  trapCounts: Partial<Record<ToeicTrapType, number>>;
}

export interface ToeicDiagnosticResult {
  estimatedScore: number; // 10-990
  confidenceMargin: number; // e.g. ±25
  listeningScore: number;
  readingScore: number;
  cefrEquivalent: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  recommendedTier: ToeicTierLevel;
  partAccuracy: Record<ToeicPartNumber, number>; // 0-100
  avgSecPerQuestion: number;
  bottlenecks: string[];
  completedAt: number;
}

export interface ToeicStudyPlanConfig {
  planId: 'crash_30' | 'foundation_45' | 'steady_60' | 'mastery_90' | 'custom';
  planTitle: string;
  targetScore: ToeicTargetScore;
  examDateIso: string; // YYYY-MM-DD
  dailyMinutes: number;
  startedAt: number;
  completedDayIndices: number[];
}

export interface UserProgress {
  learnedWords: number[]; // IDs of words learned
  knownWords: number[];   // IDs of words skipped (known)
  topicProgress: {
    [topic: string]: number; // Current level reached (e.g., 1, 2, 3)
  };
  lastActivity: {
    [wordId: number]: number; // Timestamp
  };
  vocabLearnedDates?: {
    [wordId: number]: number; // First learned / saved timestamp
  };
  srsData?: {
    [wordId: number]: SrsWordItem;
  };
  vstepHistory?: {
    examId: string;
    examTitle: string;
    date: number;
    readingScore: number; // /10
    listeningScore: number; // /10
    writingScore?: number; // /10
    speakingScore?: number; // /10
    overallScore: number; // /10
    cefrLevel: string;
  }[];
  xp: number;
  streak: number;
  lastActiveDate?: string;
  activityDates?: string[]; // YYYY-MM-DD list for 90-day streak heatmap
  weaknesses?: WeaknessItem[];
  placementResult?: PlacementResult;
  dailyGoalMins?: number;
  todayMinutesSpent?: number;
  completedQuests?: string[];
  lastQuestDate?: string;
  isVip?: boolean;
  vipPlan?: 'monthly' | 'yearly' | 'lifetime';
  vipExpiresAt?: number;
  lastDailySpin?: number;
  freeSpinsAvailable?: number;
  streakFreezeCount?: number;
  welcomeGiftClaimed?: boolean;
  vipDiscountVoucher?: number;
  gems?: number;
  unlockedCards?: string[];
  equippedCardId?: string;
  rankTier?: RankTier;
  weeklyLeagueXp?: number;
  totalSwipedWords?: number;
  maxCombo?: number;
  // TOEIC L&R Progression & Outcome Assurance
  activeTrack?: LearningTrack;
  onboardingCompleted?: boolean;
  toeicTargetScore?: ToeicTargetScore;
  toeicTier?: ToeicTierLevel;
  completedRoadmapNodes?: string[];
  toeicPartStats?: Partial<Record<ToeicPartNumber, ToeicPartPerformance>>;
  toeicHistory?: ToeicExamHistoryItem[];
  toeicDiagnostic?: ToeicDiagnosticResult;
  toeicStudyPlan?: ToeicStudyPlanConfig;
  sniperBestCombo?: number;
  bossesDefeated?: number[];
}

export interface AuthResponse {
  token: string;
  user: User;
}

export const INITIAL_PROGRESS: UserProgress = {
  learnedWords: [],
  knownWords: [],
  topicProgress: {},
  lastActivity: {},
  vocabLearnedDates: {},
  srsData: {},
  vstepHistory: [],
  xp: 0,
  streak: 0,
  lastActiveDate: '',
  activityDates: [],
  weaknesses: [],
  dailyGoalMins: 15,
  todayMinutesSpent: 0,
  completedQuests: [],
  isVip: false,
  freeSpinsAvailable: 1,
  streakFreezeCount: 1,
  welcomeGiftClaimed: false,
  gems: 60, // Bonus starter gems so user can immediately open a Mystery Chest!
  unlockedCards: ['card_r_piece_of_cake'],
  equippedCardId: 'card_r_piece_of_cake',
  rankTier: 'Gold',
  weeklyLeagueXp: 350,
  totalSwipedWords: 0,
  maxCombo: 0,
  activeTrack: 'toeic',
  onboardingCompleted: false,
  toeicTargetScore: 600,
  toeicTier: 1,
  completedRoadmapNodes: [],
  toeicPartStats: {},
  toeicHistory: [],
  sniperBestCombo: 0,
  bossesDefeated: []
};


export const evaluateLevel = (totalKnown: number) => {
  if (totalKnown < 100) return {
    level: "Beginner (A0)",
    desc: "Bạn có thể chào hỏi và giới thiệu bản thân đơn giản."
  };
  if (totalKnown < 300) return {
    level: "Elementary (A1)",
    desc: "Bạn có thể giao tiếp trong các tình huống hàng ngày cơ bản."
  };
  if (totalKnown < 600) return {
    level: "Pre-Intermediate (A2)",
    desc: "Bạn có thể hiểu các câu và cấu trúc thông dụng liên quan đến nhu cầu thiết yếu."
  };
  return {
    level: "Intermediate (B1)",
    desc: "Bạn có thể xử lý hầu hết các tình huống khi đi du lịch và viết các đoạn văn đơn giản."
  };
};

export const calculateVstepOverall = (
  reading: number,
  listening: number,
  writing = 0,
  speaking = 0
) => {
  const count = [reading, listening, writing, speaking].filter(s => s > 0).length || 1;
  const avg = (reading + listening + writing + speaking) / count;
  const rounded = Math.round(avg * 2) / 2; // Round to nearest 0.5
  let cefr: 'Below B1' | 'B1' | 'B2' | 'C1' = 'Below B1';
  if (rounded >= 8.5) cefr = 'C1';
  else if (rounded >= 6.0) cefr = 'B2';
  else if (rounded >= 4.0) cefr = 'B1';
  return { score: rounded, cefr };
};
