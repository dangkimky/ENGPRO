import { describe, it, expect } from 'vitest';
import { toeicVocabulary, TOEIC_TOPICS } from '../data/toeicVocabulary';
import { TOEIC_GRAMMAR_FORMULAS, CONFUSING_PAIRS, PARAPHRASE_MATRIX } from '../data/toeicGrammar';
import { TOEIC_PART_DRILLS } from '../data/toeicPartDrills';
import { TOEIC_MOCK_EXAMS } from '../data/toeicExams';
import { TOEIC_ROADMAP_TIERS, ROADMAP_GRAMMAR_CHECKS } from '../data/toeicRoadmapData';
import { TOEIC_PART_GUIDES } from '../data/toeicPartGuides';

describe('TOEIC Data Bank Integrity & Zero-Duplication Verification', () => {
  it('contains rich, unique TOEIC vocabulary across all 12 ETS topics without ID collisions', () => {
    expect(TOEIC_TOPICS).toHaveLength(12);
    expect(toeicVocabulary.length).toBeGreaterThanOrEqual(80);

    const ids = new Set<number>();
    const coveredTopics = new Set<string>();

    for (const w of toeicVocabulary) {
      expect(w.id).toBeGreaterThanOrEqual(5001);
      expect(ids.has(w.id)).toBe(false);
      ids.add(w.id);
      coveredTopics.add(w.topic);
      expect(w.word.trim().length).toBeGreaterThan(0);
      expect(w.meaning.trim().length).toBeGreaterThan(0);
      expect(w.example.trim().length).toBeGreaterThan(0);
      expect(w.exampleVi.trim().length).toBeGreaterThan(0);
      expect([350, 450, 600, 750, 900]).toContain(w.toeicBand);
    }

    expect(coveredTopics.size).toBe(12);
  });

  it('provides comprehensive Part 5 3-second formulas, confusing pairs, and paraphrase pairs', () => {
    expect(TOEIC_GRAMMAR_FORMULAS.length).toBeGreaterThanOrEqual(20);
    expect(CONFUSING_PAIRS.length).toBeGreaterThanOrEqual(8);
    expect(PARAPHRASE_MATRIX.length).toBeGreaterThanOrEqual(16);

    for (const f of TOEIC_GRAMMAR_FORMULAS) {
      expect(f.rule3Seconds.length).toBeGreaterThan(10);
      expect(f.exampleSentence.length).toBeGreaterThan(10);
    }
  });

  it('validates every Part 1-7 drill item has valid options, correctAnswer bounds, and audio/passage media', () => {
    const drillIds = new Set<number>();
    const partsPresent = new Set<number>();

    for (const q of TOEIC_PART_DRILLS) {
      expect(drillIds.has(q.id)).toBe(false);
      drillIds.add(q.id);
      partsPresent.add(q.part);

      const expectedOptionsCount = q.part === 2 ? 3 : 4;
      expect(q.options).toHaveLength(expectedOptionsCount);
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswer).toBeLessThan(expectedOptionsCount);
      expect(q.quickRule3s.trim().length).toBeGreaterThan(5);
      expect(q.explanationVi.trim().length).toBeGreaterThan(5);

      if (q.part === 1) {
        expect(q.sceneId).toBeTruthy();
        expect(q.audioScript).toBeTruthy();
      }
      if (q.part === 2 || q.part === 4) {
        expect(q.audioScript).toBeTruthy();
      }
      if (q.part === 3) {
        expect(q.dialogueTurns && q.dialogueTurns.length).toBeGreaterThanOrEqual(2);
      }
      if (q.part === 6 || q.part === 7) {
        expect(q.passages && q.passages.length).toBeGreaterThanOrEqual(1);
      }
    }

    // All 7 Parts must be covered!
    expect([...partsPresent].sort()).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('validates all TOEIC mock exams cover Parts 1-7 cleanly with unique question IDs', () => {
    expect(TOEIC_MOCK_EXAMS.length).toBeGreaterThanOrEqual(2);

    for (const exam of TOEIC_MOCK_EXAMS) {
      const qIds = new Set<number>();
      const parts = new Set<number>();
      for (const q of exam.questions) {
        expect(qIds.has(q.id)).toBe(false);
        qIds.add(q.id);
        parts.add(q.part);
        expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
        expect(q.correctAnswer).toBeLessThan(q.options.length);
      }
      expect([...parts].sort()).toEqual([1, 2, 3, 4, 5, 6, 7]);
    }
  });

  it('verifies 100% of TOEIC drills, mock exams & grammar formulas have Vietnamese case explanations & bilingual translations', () => {
    expect(toeicVocabulary.length).toBe(120);

    for (const f of TOEIC_GRAMMAR_FORMULAS) {
      expect(f.exampleVi && f.exampleVi.trim().length).toBeGreaterThan(5);
      expect(f.cases && f.cases.length).toBeGreaterThanOrEqual(2);
    }

    const allQuestions = [
      ...TOEIC_PART_DRILLS,
      ...TOEIC_MOCK_EXAMS.flatMap(ex => ex.questions)
    ];

    for (const q of allQuestions) {
      expect(q.questionVi && q.questionVi.trim().length).toBeGreaterThan(3);
      expect(q.optionsVi).toHaveLength(q.options.length);
      expect(q.optionExplanations).toHaveLength(q.options.length);

      if (q.audioScript) {
        expect(q.audioScriptVi && q.audioScriptVi.trim().length).toBeGreaterThan(5);
      }
      if (q.dialogueTurns) {
        for (const t of q.dialogueTurns) {
          expect(t.textVi && t.textVi.trim().length).toBeGreaterThan(3);
        }
      }
      if (q.passages) {
        for (const p of q.passages) {
          expect(p.bodyVi && p.bodyVi.trim().length).toBeGreaterThan(10);
        }
      }
    }
  });

  it('verifies 40-node TOEIC outcome roadmap, Part 1-7 tactical guides, and valid vocabulary references', () => {
    expect(TOEIC_PART_GUIDES).toHaveLength(7);
    expect(TOEIC_PART_GUIDES.map(g => g.part)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    for (const g of TOEIC_PART_GUIDES) {
      expect(g.cases.length).toBeGreaterThanOrEqual(2);
      expect(g.stepByStepProcessVi.length).toBeGreaterThanOrEqual(3);
    }

    const validVocabIds = new Set(toeicVocabulary.map(v => v.id));
    expect(TOEIC_ROADMAP_TIERS).toHaveLength(5);

    let totalNodes = 0;
    for (const tierSpec of TOEIC_ROADMAP_TIERS) {
      expect(tierSpec.exitStandard.minListening + tierSpec.exitStandard.minReading).toBe(tierSpec.exitStandard.minTotal);
      expect(tierSpec.nodes).toHaveLength(8);
      totalNodes += tierSpec.nodes.length;

      for (const node of tierSpec.nodes) {
        if (node.vocabIds) {
          for (const vid of node.vocabIds) {
            expect(validVocabIds.has(vid)).toBe(true);
          }
        }
      }
      expect(ROADMAP_GRAMMAR_CHECKS[tierSpec.tier].length).toBe(3);
    }
    expect(totalNodes).toBe(40);
  });
});
