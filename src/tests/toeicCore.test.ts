import { describe, it, expect } from 'vitest';
import {
  LISTENING_SCALE_100,
  READING_SCALE_100,
  convertRawToScaled,
  calculateToeicScore,
  toeicToCefr,
  recommendTierFromScore
} from '../data/toeicScoreTable';
import { selectVoiceForProfile } from '../utils/multiAccentAudio';
import {
  evaluateToeicReadiness,
  evaluatePartPacing,
  generateToeicSchedule
} from '../utils/readinessGate';
import { INITIAL_PROGRESS, UserProgress } from '../types';
import { buildUnifiedVocabulary } from '../data/vocabRegistry';
import {
  getDailyReviewBuckets,
  computeWordMemoryHealth,
  calculateNextSrsState
} from '../utils/srsEngine';

describe('TOEIC Score Conversion Table & Calculations', () => {
  it('has monotonic 101-entry tables bounded between 5 and 495', () => {
    expect(LISTENING_SCALE_100).toHaveLength(101);
    expect(READING_SCALE_100).toHaveLength(101);

    for (let i = 1; i <= 100; i++) {
      expect(LISTENING_SCALE_100[i]).toBeGreaterThanOrEqual(LISTENING_SCALE_100[i - 1]);
      expect(READING_SCALE_100[i]).toBeGreaterThanOrEqual(READING_SCALE_100[i - 1]);
      expect(LISTENING_SCALE_100[i]).toBeLessThanOrEqual(495);
      expect(READING_SCALE_100[i]).toBeLessThanOrEqual(495);
      expect(LISTENING_SCALE_100[i]).toBeGreaterThanOrEqual(5);
    }
  });

  it('scales raw mini-test and full-test counts accurately', () => {
    const perfect = calculateToeicScore(100, 100, 100, 100);
    expect(perfect.totalScore).toBe(990);
    expect(perfect.cefr).toBe('C1');

    const zero = calculateToeicScore(0, 100, 0, 100);
    expect(zero.totalScore).toBe(10);
    expect(zero.cefr).toBe('A1');

    // Mini test 30/50 listening (60%), 35/50 reading (70%)
    const mini = calculateToeicScore(30, 50, 35, 50);
    expect(mini.listeningScore).toBe(LISTENING_SCALE_100[60]);
    expect(mini.readingScore).toBe(READING_SCALE_100[70]);
    expect(mini.totalScore).toBe(LISTENING_SCALE_100[60] + READING_SCALE_100[70]);
    expect(convertRawToScaled(10, 0, 'listening')).toBe(5);
  });

  it('maps CEFR levels and recommends tiers properly', () => {
    expect(toeicToCefr(950)).toBe('C1');
    expect(toeicToCefr(790)).toBe('B2');
    expect(toeicToCefr(555)).toBe('B1');
    expect(toeicToCefr(250)).toBe('A2');
    expect(toeicToCefr(150)).toBe('A1');

    expect(recommendTierFromScore(250)).toBe(1);
    expect(recommendTierFromScore(400)).toBe(2);
    expect(recommendTierFromScore(550)).toBe(3);
    expect(recommendTierFromScore(700)).toBe(4);
    expect(recommendTierFromScore(850)).toBe(5);
  });
});

describe('Multi-Accent Audio Profile Selection', () => {
  const mockVoices = [
    { name: 'Microsoft David - English (United States)', lang: 'en-US' },
    { name: 'Microsoft Zira - English (United States)', lang: 'en-US' },
    { name: 'Google UK English Male', lang: 'en-GB' },
    { name: 'Google UK English Female', lang: 'en-GB' },
    { name: 'Karen (Australia)', lang: 'en-AU' }
  ] as unknown as SpeechSynthesisVoice[];

  it('selects matching accent & gender voice cleanly', () => {
    const ukMale = selectVoiceForProfile(mockVoices, 'UK', 'male');
    expect(ukMale.lang).toBe('en-GB');
    expect(ukMale.voice?.name).toContain('UK English Male');

    const usFemale = selectVoiceForProfile(mockVoices, 'US', 'female');
    expect(usFemale.lang).toBe('en-US');
    expect(usFemale.voice?.name).toContain('Zira');

    const au = selectVoiceForProfile(mockVoices, 'AU', 'female');
    expect(au.lang).toBe('en-AU');
    expect(au.voice?.name).toContain('Karen');
  });

  it('handles empty voice lists safely with pitch modulation fallback', () => {
    const emptyMale = selectVoiceForProfile([], 'CA', 'male');
    const emptyFemale = selectVoiceForProfile([], 'CA', 'female');
    expect(emptyMale.voice).toBeNull();
    expect(emptyMale.lang).toBe('en-CA');
    expect(emptyMale.pitch).toBeLessThan(emptyFemale.pitch);
  });
});

describe('Readiness Gate Engine & Study Planner', () => {
  it('flags missing gates with actionable remediation when learner starts out', () => {
    const evalResult = evaluateToeicReadiness(INITIAL_PROGRESS, [1, 2, 3]);
    expect(evalResult.isCertifiedReady).toBe(false);
    expect(evalResult.gates).toHaveLength(4);
    expect(evalResult.gates.every(g => g.remediationAction !== undefined)).toBe(true);
  });

  it('certifies readiness when all 4 non-negotiable gates are satisfied for target 600', () => {
    const vocabIds = Array.from({ length: 300 }, (_, i) => 5000 + i);
    const readyProgress: UserProgress = {
      ...INITIAL_PROGRESS,
      toeicTargetScore: 600,
      learnedWords: vocabIds,
      toeicPartStats: {
        1: { attempted: 10, correct: 9, avgTimeSec: 12 },
        2: { attempted: 20, correct: 16, avgTimeSec: 10 },
        3: { attempted: 15, correct: 12, avgTimeSec: 20 },
        5: { attempted: 30, correct: 25, avgTimeSec: 22 },
        7: { attempted: 20, correct: 15, avgTimeSec: 40 }
      },
      toeicHistory: [
        {
          examId: 't1',
          examTitle: 'Test 1',
          mode: 'full',
          strictMode: true,
          date: Date.now(),
          listeningRaw: 70,
          listeningTotal: 100,
          readingRaw: 65,
          readingTotal: 100,
          listeningScore: 350,
          readingScore: 305,
          totalScore: 655,
          readingTimeSpentSec: 4100,
          partBreakdown: {
            1: { correct: 5, total: 6, avgTimeSec: 12 },
            2: { correct: 20, total: 25, avgTimeSec: 10 },
            3: { correct: 25, total: 39, avgTimeSec: 20 },
            4: { correct: 20, total: 30, avgTimeSec: 20 },
            5: { correct: 24, total: 30, avgTimeSec: 22 },
            6: { correct: 12, total: 16, avgTimeSec: 30 },
            7: { correct: 29, total: 54, avgTimeSec: 45 }
          },
          trapCounts: {}
        },
        {
          examId: 't2',
          examTitle: 'Test 2',
          mode: 'full',
          strictMode: true,
          date: Date.now() - 86400000,
          listeningRaw: 68,
          listeningTotal: 100,
          readingRaw: 64,
          readingTotal: 100,
          listeningScore: 335,
          readingScore: 300,
          totalScore: 635,
          readingTimeSpentSec: 4200,
          partBreakdown: {
            1: { correct: 5, total: 6, avgTimeSec: 12 },
            2: { correct: 19, total: 25, avgTimeSec: 10 },
            3: { correct: 25, total: 39, avgTimeSec: 20 },
            4: { correct: 19, total: 30, avgTimeSec: 20 },
            5: { correct: 24, total: 30, avgTimeSec: 22 },
            6: { correct: 12, total: 16, avgTimeSec: 30 },
            7: { correct: 28, total: 54, avgTimeSec: 45 }
          },
          trapCounts: {}
        }
      ]
    };

    const result = evaluateToeicReadiness(readyProgress, vocabIds);
    expect(result.isCertifiedReady).toBe(true);
    expect(result.readinessPct).toBeGreaterThanOrEqual(95);
    expect(result.predictedScore).toBe(655);
  });

  it('evaluates reading pacing accurately and generates day-by-day plans with taper week', () => {
    expect(evaluatePartPacing(5, 150, 10).status).toBe('fast');
    expect(evaluatePartPacing(5, 250, 10).status).toBe('on_track');
    expect(evaluatePartPacing(5, 500, 10).status).toBe('slow');

    const schedule30 = generateToeicSchedule('crash_30', 30, 600);
    expect(schedule30).toHaveLength(30);
    expect(schedule30[6].isBossOrMockDay).toBe(true);
    expect(schedule30[29].phaseLabel).toContain('Nước Rút');
  });
});

describe('Unified Vocabulary Library & Daily SRS Buckets (Recent vs Forgetting Risk)', () => {
  it('merges general, TOEIC 5001+, and custom words cleanly without duplicates', () => {
    const unified = buildUnifiedVocabulary([
      {
        id: 999001,
        word: 'CustomTerm',
        type: 'n',
        meaning: 'Thuật ngữ riêng',
        topic: 'Custom',
        level: 1
      }
    ]);
    const ids = new Set(unified.map(w => w.id));
    expect(ids.size).toBe(unified.length);
    expect(ids.has(1)).toBe(true);
    expect(ids.has(5001)).toBe(true);
    expect(ids.has(5120)).toBe(true);
    expect(ids.has(999001)).toBe(true);
  });

  it('separates recently learned words (<=72h) from high forgetting-risk words accurately', () => {
    const unified = buildUnifiedVocabulary([]);
    const now = Date.now();
    const ONE_DAY_MS = 24 * 60 * 60 * 1000;

    // 5001: learned 10 hours ago (recent)
    // 5002: learned 6 days ago with expired review date & lapses=1 (forgetting risk!)
    // 5003: mastered 2 days ago with long interval (should NOT clutter recent/forgetting)
    const learnedIds = [5001, 5002, 5003];
    const vocabLearnedDates: Record<number, number> = {
      5001: now - 10 * 3600 * 1000,
      5002: now - 6 * ONE_DAY_MS,
      5003: now - 20 * ONE_DAY_MS
    };
    const lastActivity: Record<number, number> = {
      5001: now - 10 * 3600 * 1000,
      5002: now - 5 * ONE_DAY_MS,
      5003: now - ONE_DAY_MS
    };
    const srsData = {
      5001: { ...calculateNextSrsState(5001, 4), learnedAt: vocabLearnedDates[5001], lastReviewed: lastActivity[5001] },
      5002: {
        wordId: 5002,
        interval: 1,
        repetitions: 0,
        easeFactor: 1.9,
        lastReviewed: lastActivity[5002],
        nextReviewDate: now - 3 * ONE_DAY_MS,
        lapses: 2,
        state: 'learning' as const,
        learnedAt: vocabLearnedDates[5002],
        lastReviewGrade: 1
      },
      5003: {
        wordId: 5003,
        interval: 21,
        repetitions: 5,
        easeFactor: 2.5,
        lastReviewed: lastActivity[5003],
        nextReviewDate: now + 20 * ONE_DAY_MS,
        lapses: 0,
        state: 'mastered' as const,
        learnedAt: vocabLearnedDates[5003],
        lastReviewGrade: 5
      }
    };

    const buckets = getDailyReviewBuckets(unified, learnedIds, lastActivity, srsData, vocabLearnedDates, 10, now);
    expect(buckets.recentlyLearned.map(i => i.word.id)).toContain(5001);
    expect(buckets.forgettingRisk.map(i => i.word.id)).toContain(5002);
    expect(buckets.masteredWords.map(i => i.word.id)).toContain(5003);
    expect(buckets.recentlyLearned.map(i => i.word.id)).not.toContain(5003);

    const mixIds = buckets.smartDailyMix.map(i => i.word.id);
    expect(mixIds).toContain(5002);
    expect(mixIds).toContain(5001);
    expect(new Set(mixIds).size).toBe(mixIds.length);

    const health = computeWordMemoryHealth(unified, learnedIds, lastActivity, srsData, vocabLearnedDates, now);
    expect(health.totalInLibrary).toBe(3);
    expect(health.recentCount).toBeGreaterThanOrEqual(1);
    expect(health.forgettingRiskCount).toBeGreaterThanOrEqual(1);
    expect(health.masteredCount).toBe(1);
  });
});
