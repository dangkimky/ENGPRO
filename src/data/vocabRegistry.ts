import { vocabulary as staticVocabulary, Word } from './vocabulary';
import { toeicVocabulary, ToeicVocabWord } from './toeicVocabulary';

export type UnifiedVocabWord = Word & Partial<ToeicVocabWord>;

/**
 * Merges General Vocabulary (1..1010), Curated TOEIC L&R Vocabulary (5001+),
 * and user's custom personal words into a single de-duplicated lookup catalog.
 */
export function buildUnifiedVocabulary(customWords: Word[] = []): UnifiedVocabWord[] {
  const byId = new Map<number, UnifiedVocabWord>();

  for (const w of staticVocabulary) {
    byId.set(w.id, w);
  }
  for (const tw of toeicVocabulary) {
    byId.set(tw.id, tw);
  }
  for (const cw of customWords) {
    byId.set(cw.id, cw);
  }

  return Array.from(byId.values());
}

/**
 * Identifies whether a word belongs to the curated ETS TOEIC vocabulary bank.
 */
export function isToeicWord(word: Partial<UnifiedVocabWord>): boolean {
  return typeof word.toeicBand === 'number' || (typeof word.id === 'number' && word.id >= 5001 && word.id < 6000);
}
