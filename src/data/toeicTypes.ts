import { ToeicAccent, ToeicPartNumber, ToeicTierLevel, ToeicTrapType } from '../types';
import { DialogueTurn } from '../utils/multiAccentAudio';
import { Part1SceneId } from '../components/ToeicPart1Scene';

export interface ToeicGraphicData {
  kind: 'schedule' | 'invoice' | 'chart' | 'directory' | 'coupon';
  title: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
  footerNote?: string;
}

export interface ToeicPassageDocument {
  label: string; // e.g., "Document 1: E-mail", "Document 2: Order Form"
  docType: 'email' | 'memo' | 'notice' | 'article' | 'chat' | 'invoice' | 'schedule';
  headerMeta?: string; // From / To / Subject / Date
  body: string;
  bodyVi?: string; // Full Vietnamese translation for bilingual study
}

export interface ToeicVocabTakeaway {
  word: string;
  ipa?: string;
  pos: string;
  meaningVi: string;
  vocabId?: number;
}

export interface ToeicQuestionItem {
  id: number;
  part: ToeicPartNumber;
  tier: ToeicTierLevel;
  accent?: ToeicAccent;
  groupId?: string; // Connects 3 Qs sharing 1 audio or 2-5 Qs sharing a Part 6/7 passage
  sceneId?: Part1SceneId; // Part 1 visual SVG
  audioScript?: string; // Part 1 options / Part 2 Q+A / Part 4 talk
  audioScriptVi?: string; // Vietnamese translation of audioScript
  dialogueTurns?: DialogueTurn[]; // Part 3 multi-speaker dialogue
  graphic?: ToeicGraphicData; // Part 3/4 graphic
  passages?: ToeicPassageDocument[]; // Part 6 & Part 7 Single/Double/Triple passages
  question: string;
  questionVi?: string; // Vietnamese translation of question stem
  options: string[]; // 4 options (3 options for Part 2)
  optionsVi?: string[]; // Vietnamese translation for each option A/B/C/D
  optionExplanations?: string[]; // Detailed Vietnamese case-by-case explanation for each option A/B/C/D
  correctAnswer: number;
  quickRule3s: string;
  explanationVi: string;
  evidenceQuote?: string;
  paraphraseNote?: string;
  vocabTakeaways?: ToeicVocabTakeaway[];
  trapType: ToeicTrapType;
}

export interface ToeicMockExam {
  id: string;
  title: string;
  mode: 'mini' | 'full';
  targetAudience: string;
  listeningMinutes: number;
  readingMinutes: number;
  description: string;
  questions: ToeicQuestionItem[];
}
