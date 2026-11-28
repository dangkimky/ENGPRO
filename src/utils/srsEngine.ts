import { Word } from '../data/vocabulary';
import { SrsWordItem } from '../types';

export interface WordReviewState {
  word: Word;
  daysSinceLastReview: number;
  memoryRetention: number; // 0% - 100%
  urgencyLevel: 'high' | 'medium' | 'low';
  nextReviewDate?: number;
  scheduledIntervalDays?: number;
  repetitionCount?: number;
  easeFactor?: number;
  srsState?: 'new' | 'learning' | 'review' | 'mastered';
  learnedAt?: number;
  lapses?: number;
  lastReviewGrade?: number;
}

const ONE_DAY_MS = 24 * 60 * 60 * 1000;
const EIGHT_HOURS_MS = 8 * 60 * 60 * 1000;
const THREE_DAYS_MS = 3 * ONE_DAY_MS;

function evaluateWordRetention(
  word: Word,
  lastTime: number,
  srsItem: SrsWordItem | undefined,
  now: number,
  fallbackLearnedAt?: number
): WordReviewState & { priorityScore: number; reviewedRecently: boolean; isOverdue: boolean } {
  const msSince = Math.max(0, now - lastTime);
  const daysSince = msSince / ONE_DAY_MS;
  const reviewedRecently = msSince < EIGHT_HOURS_MS;

  const ease = srsItem?.easeFactor || 2.5;
  const stability = Math.max(0.5, (srsItem?.interval || 1) * (ease / 2.5));

  // Ebbinghaus retention: R = e^(-t / S)
  const retention = Math.max(0.05, Math.min(1.0, Math.exp(-daysSince / stability)));
  const retentionPct = Math.round(retention * 100);

  let isOverdue = false;
  let overdueDays = 0;
  if (srsItem?.nextReviewDate) {
    if (now >= srsItem.nextReviewDate) {
      isOverdue = true;
      overdueDays = (now - srsItem.nextReviewDate) / ONE_DAY_MS;
    }
  } else if (daysSince >= 1) {
    isOverdue = true;
    overdueDays = daysSince - 1;
  }

  let urgency: 'high' | 'medium' | 'low' = 'low';
  if (isOverdue || daysSince >= 2 || retentionPct < 55 || (srsItem?.lapses || 0) >= 1) {
    urgency = 'high';
  } else if (daysSince >= 1 || retentionPct < 75) {
    urgency = 'medium';
  }

  const lapsePenalty = (srsItem?.lapses || 0) * 15;
  let priorityScore = (100 - retentionPct) + (overdueDays * 20) + lapsePenalty;
  if (reviewedRecently && (srsItem?.lastReviewGrade || 4) >= 3) {
    priorityScore -= 200;
  }

  return {
    word,
    daysSinceLastReview: Number(daysSince.toFixed(1)),
    memoryRetention: retentionPct,
    urgencyLevel: urgency,
    nextReviewDate: srsItem?.nextReviewDate,
    scheduledIntervalDays: srsItem?.interval,
    repetitionCount: srsItem?.repetitions || 0,
    easeFactor: srsItem?.easeFactor || 2.5,
    srsState: srsItem?.state || 'learning',
    learnedAt: srsItem?.learnedAt || fallbackLearnedAt,
    lapses: srsItem?.lapses || 0,
    lastReviewGrade: srsItem?.lastReviewGrade,
    priorityScore,
    reviewedRecently,
    isOverdue
  };
}

/**
 * SuperMemo-2 / Ebbinghaus algorithmic calculator for Spaced Repetition.
 * Computes interval, ease factor, repetition count and next review timestamp.
 */
export function calculateNextSrsState(
  wordId: number,
  grade: number, // 1 (blackout) to 5 (flawless without hints)
  currentSrs?: SrsWordItem,
  sourceTag?: string
): SrsWordItem {
  const now = Date.now();

  let repetitions = currentSrs?.repetitions || 0;
  let easeFactor = currentSrs?.easeFactor || 2.5;
  let interval = currentSrs?.interval || 1;
  let lapses = currentSrs?.lapses || 0;

  if (grade >= 3) {
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 3;
    } else {
      interval = Math.max(1, Math.round(interval * easeFactor));
    }
    repetitions += 1;
    easeFactor = easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;
  } else {
    repetitions = 0;
    interval = 1;
    lapses += 1;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
  }

  const nextReviewDate = now + interval * ONE_DAY_MS;
  let state: 'new' | 'learning' | 'review' | 'mastered' = 'learning';
  if (repetitions >= 4 && easeFactor >= 2.2) {
    state = 'mastered';
  } else if (repetitions >= 1) {
    state = 'review';
  }

  return {
    wordId,
    interval,
    repetitions,
    easeFactor: Number(easeFactor.toFixed(2)),
    lastReviewed: now,
    nextReviewDate,
    lapses,
    state,
    learnedAt: currentSrs?.learnedAt || now,
    lastReviewGrade: grade,
    sourceTag: sourceTag || currentSrs?.sourceTag
  };
}

/**
 * Spaced Repetition Engine (SRS) based on SM-2 and Ebbinghaus Forgetting Curve:
 * Prioritizes words strictly due for review, avoids repeating words reviewed recently,
 * and dynamically surfaces the words most in danger of being forgotten.
 */
export function getDueForReviewWords(
  allVocabulary: Word[],
  learnedWordIds: number[],
  lastActivityMap: { [wordId: number]: number } = {},
  srsDataMap: { [wordId: number]: SrsWordItem } = {},
  limit = 5
): WordReviewState[] {
  if (!learnedWordIds || learnedWordIds.length === 0) {
    return [];
  }

  const now = Date.now();
  const learnedSet = new Set(learnedWordIds);
  const scoredWords: (WordReviewState & { priorityScore: number })[] = [];

  for (const word of allVocabulary) {
    if (!learnedSet.has(word.id)) continue;
    const srsItem = srsDataMap[word.id];
    const lastTime = srsItem?.lastReviewed || lastActivityMap[word.id] || (now - ONE_DAY_MS * 2);
    const evaluated = evaluateWordRetention(word, lastTime, srsItem, now);
    scoredWords.push(evaluated);
  }

  scoredWords.sort((a, b) => b.priorityScore - a.priorityScore);
  return scoredWords.slice(0, limit).map(({ priorityScore, ...rest }) => rest);
}

export interface DailyReviewBuckets {
  allStates: WordReviewState[];
  recentlyLearned: WordReviewState[];
  forgettingRisk: WordReviewState[];
  masteredWords: WordReviewState[];
  smartDailyMix: WordReviewState[];
}

export interface MemoryHealthSummary {
  totalInLibrary: number;
  recentCount: number;
  forgettingRiskCount: number;
  masteredCount: number;
  averageRetentionPct: number;
}

/**
 * Separates user's learned library into:
 * 1) recentlyLearned: newly learned within 72h needing short-term consolidation
 * 2) forgettingRisk: overdue, low Ebbinghaus retention (<65%), or previous lapses >= 1
 * 3) smartDailyMix: curated 60% forgetting-risk + 40% recent words for daily review
 */
export function getDailyReviewBuckets(
  allVocabulary: Word[],
  learnedWordIds: number[] = [],
  lastActivityMap: { [wordId: number]: number } = {},
  srsDataMap: { [wordId: number]: SrsWordItem } = {},
  vocabLearnedDates: { [wordId: number]: number } = {},
  mixLimit = 12,
  now = Date.now()
): DailyReviewBuckets {
  if (!learnedWordIds.length) {
    return {
      allStates: [],
      recentlyLearned: [],
      forgettingRisk: [],
      masteredWords: [],
      smartDailyMix: []
    };
  }

  const learnedSet = new Set(learnedWordIds);
  const allEvaluated: ReturnType<typeof evaluateWordRetention>[] = [];

  for (const word of allVocabulary) {
    if (!learnedSet.has(word.id)) continue;
    const srsItem = srsDataMap[word.id];
    const learnedTimestamp = srsItem?.learnedAt || vocabLearnedDates[word.id] || lastActivityMap[word.id];
    const lastTime = srsItem?.lastReviewed || lastActivityMap[word.id] || learnedTimestamp || (now - ONE_DAY_MS * 2);
    allEvaluated.push(evaluateWordRetention(word, lastTime, srsItem, now, learnedTimestamp));
  }

  const forgettingRisk = allEvaluated
    .filter(
      item =>
        item.isOverdue ||
        item.memoryRetention < 65 ||
        (item.lapses || 0) >= 1 ||
        (item.lastReviewGrade !== undefined && item.lastReviewGrade < 3)
    )
    .sort((a, b) => b.priorityScore - a.priorityScore);

  const recentlyLearned = allEvaluated
    .filter(item => {
      const addedAt = item.learnedAt || lastActivityMap[item.word.id];
      const isWithinWindow = addedAt ? now - addedAt <= THREE_DAYS_MS : false;
      return isWithinWindow && item.srsState !== 'mastered';
    })
    .sort((a, b) => (b.learnedAt || 0) - (a.learnedAt || 0));

  const masteredWords = allEvaluated.filter(item => item.srsState === 'mastered');

  // Build balanced daily review mix (~60% at-risk, ~40% recent, backfilling any remaining slots)
  const riskQuota = Math.ceil(mixLimit * 0.6);
  const selectedIds = new Set<number>();
  const smartDailyMix: WordReviewState[] = [];

  for (const item of forgettingRisk.slice(0, riskQuota)) {
    selectedIds.add(item.word.id);
    smartDailyMix.push(item);
  }
  for (const item of recentlyLearned) {
    if (smartDailyMix.length >= mixLimit) break;
    if (!selectedIds.has(item.word.id)) {
      selectedIds.add(item.word.id);
      smartDailyMix.push(item);
    }
  }
  for (const item of [...allEvaluated].sort((a, b) => b.priorityScore - a.priorityScore)) {
    if (smartDailyMix.length >= mixLimit) break;
    if (!selectedIds.has(item.word.id)) {
      selectedIds.add(item.word.id);
      smartDailyMix.push(item);
    }
  }

  return {
    allStates: allEvaluated,
    recentlyLearned,
    forgettingRisk,
    masteredWords,
    smartDailyMix
  };
}

export function computeWordMemoryHealth(
  allVocabulary: Word[],
  learnedWordIds: number[] = [],
  lastActivityMap: { [wordId: number]: number } = {},
  srsDataMap: { [wordId: number]: SrsWordItem } = {},
  vocabLearnedDates: { [wordId: number]: number } = {},
  now = Date.now()
): MemoryHealthSummary {
  const buckets = getDailyReviewBuckets(
    allVocabulary,
    learnedWordIds,
    lastActivityMap,
    srsDataMap,
    vocabLearnedDates,
    12,
    now
  );
  const totalInLibrary = buckets.allStates.length;
  const averageRetentionPct = totalInLibrary
    ? Math.round(buckets.allStates.reduce((sum, s) => sum + s.memoryRetention, 0) / totalInLibrary)
    : 0;

  return {
    totalInLibrary,
    recentCount: buckets.recentlyLearned.length,
    forgettingRiskCount: buckets.forgettingRisk.length,
    masteredCount: buckets.masteredWords.length,
    averageRetentionPct
  };
}

/**
 * Predicts upcoming review forecast for the user's library
 */
export function getUpcomingReviewForecast(
  learnedWordIds: number[],
  srsDataMap: { [wordId: number]: SrsWordItem } = {}
): { dueToday: number; dueTomorrow: number; dueInThreeDays: number; masteredCount: number } {
  const now = Date.now();
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;
  let dueToday = 0;
  let dueTomorrow = 0;
  let dueInThreeDays = 0;
  let masteredCount = 0;

  learnedWordIds.forEach(id => {
    const item = srsDataMap[id];
    if (!item) {
      dueToday++;
      return;
    }
    if (item.state === 'mastered') {
      masteredCount++;
    }
    const diff = item.nextReviewDate - now;
    if (diff <= 0) {
      dueToday++;
    } else if (diff <= ONE_DAY_MS) {
      dueTomorrow++;
    } else if (diff <= ONE_DAY_MS * 3) {
      dueInThreeDays++;
    }
  });

  return { dueToday, dueTomorrow, dueInThreeDays, masteredCount };
}

/**
 * Filters out already learned or known words to present strictly UNLEARNED vocabulary.
 * Ensures the selected words belong to the same topic/theme for cohesive learning.
 */
export function getFreshUnlearnedWords(
  allVocabulary: Word[],
  learnedWordIds: number[] = [],
  knownWordIds: number[] = [],
  preferredTopic?: string,
  limit = 5
): { words: Word[]; topic: string } {
  const learnedSet = new Set(learnedWordIds);
  const knownSet = new Set(knownWordIds);

  // Filter completely unlearned words
  const unlearned = allVocabulary.filter(w => !learnedSet.has(w.id) && !knownSet.has(w.id));

  if (unlearned.length === 0) {
    // If user finished all words, pick top for mastery
    const fallback = allVocabulary.slice(0, limit);
    return { words: fallback, topic: fallback[0]?.topic || 'General' };
  }

  // If user has a preferred topic or current topic, try to fulfill from it
  if (preferredTopic) {
    const topicWords = unlearned.filter(w => w.topic.toLowerCase() === preferredTopic.toLowerCase());
    if (topicWords.length >= limit) {
      return { words: topicWords.slice(0, limit), topic: preferredTopic };
    }
  }

  // Otherwise, group by topic and pick the topic with the richest pool of unlearned words
  const topicCounts = new Map<string, Word[]>();
  unlearned.forEach(w => {
    const list = topicCounts.get(w.topic) || [];
    list.push(w);
    topicCounts.set(w.topic, list);
  });

  let bestTopic = '';
  let bestList: Word[] = [];
  topicCounts.forEach((list, topic) => {
    if (list.length >= limit && list.length > bestList.length) {
      bestTopic = topic;
      bestList = list;
    }
  });

  if (bestList.length >= limit) {
    return { words: bestList.slice(0, limit), topic: bestTopic };
  }

  // Fallback: take first available
  return { words: unlearned.slice(0, limit), topic: unlearned[0]?.topic || 'General' };
}

export interface DialogueTurn {
  speaker: string;
  roleTitle: string;
  text: string;
  textVi: string;
}

export interface DialogueQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

/**
 * Creates cohesive learning scenario details tying the newly learned words together.
 */
export interface CoherentSessionContext {
  topic: string;
  domain: string;
  situationTitle: string;
  situationDesc: string;
  aiPartnerRole: string;
  userRole: string;
  speakingPrompt: string;
  speakingPromptVi: string;
  dialogue: DialogueTurn[];
  dialogueQuestion: DialogueQuestion;
  listeningSentence: string;
  listeningTranslation: string;
  aiFirstMessage: string;
  aiFirstMessageVi: string;
  suggestedUserResponses: string[];
}

export function detectVocabularyDomain(words: Word[], topicName: string): 'kitchen_dining' | 'work_career' | 'travel_transport' | 'daily_home' | 'shopping' | 'health_wellness' | 'general' {
  const allText = (topicName + ' ' + words.map(w => `${w.word} ${w.meaning}`).join(' ')).toLowerCase();
  
  if (
    allText.includes('spoon') || allText.includes('plate') || allText.includes('cup') || 
    allText.includes('glass') || allText.includes('bowl') || allText.includes('fork') || 
    allText.includes('knife') || allText.includes('kitchen') || allText.includes('food') || 
    allText.includes('dining') || allText.includes('cook') || allText.includes('thìa') || 
    allText.includes('đĩa') || allText.includes('bát') || allText.includes('nhà bếp') ||
    allText.includes('household') || allText.includes('dish') || allText.includes('pan')
  ) {
    return 'kitchen_dining';
  }

  if (
    allText.includes('job') || allText.includes('work') || allText.includes('career') || 
    allText.includes('interview') || allText.includes('colleague') || allText.includes('boss') || 
    allText.includes('meeting') || allText.includes('project') || allText.includes('deadline') || 
    allText.includes('salary') || allText.includes('company') || allText.includes('office') ||
    allText.includes('business') || allText.includes('responsibility')
  ) {
    return 'work_career';
  }

  if (
    allText.includes('travel') || allText.includes('flight') || allText.includes('hotel') || 
    allText.includes('airport') || allText.includes('passport') || allText.includes('luggage') || 
    allText.includes('ticket') || allText.includes('trip') || allText.includes('tourism')
  ) {
    return 'travel_transport';
  }

  if (
    allText.includes('shop') || allText.includes('buy') || allText.includes('store') || 
    allText.includes('price') || allText.includes('discount') || allText.includes('money') || 
    allText.includes('cash') || allText.includes('market') || allText.includes('clothes')
  ) {
    return 'shopping';
  }

  if (
    allText.includes('health') || allText.includes('doctor') || allText.includes('hospital') || 
    allText.includes('medicine') || allText.includes('sick') || allText.includes('exercise') || 
    allText.includes('fit') || allText.includes('pain')
  ) {
    return 'health_wellness';
  }

  if (
    allText.includes('house') || allText.includes('home') || allText.includes('family') || 
    allText.includes('room') || allText.includes('clean') || allText.includes('bed') || 
    allText.includes('morning') || allText.includes('daily')
  ) {
    return 'daily_home';
  }

  return 'general';
}

export function buildFallbackCoherentContext(newWords: Word[], topicName: string): CoherentSessionContext {
  const domain = detectVocabularyDomain(newWords, topicName);
  const wordsStr = newWords.map(w => w.word).join(', ');

  if (domain === 'kitchen_dining') {
    return {
      topic: "Bàn Ăn & Đồ Dùng Nhà Bếp (Dining & Kitchen Tableware)",
      domain: 'kitchen_dining',
      situationTitle: "Bày Bàn Tiệc & Chuẩn Bị Bữa Ăn (Dinner Table Setting)",
      situationDesc: `Vận dụng các từ vựng đồ dùng nhà bếp (${wordsStr}) để chuẩn bị một bàn tiệc ấm cúng cho khách.`,
      aiPartnerRole: "Dinner Host (Chủ tiệc)",
      userRole: "Helper / Guest (Người hỗ trợ / Khách mời)",
      speakingPrompt: "Describe how you usually prepare and set the dining table for a family dinner. Which tableware items (such as plates, bowls, spoons, and glasses) do you place for each guest?",
      speakingPromptVi: "Hãy mô tả cách bạn chuẩn bị và sắp xếp bàn ăn cho bữa tối gia đình. Bạn sắp xếp những đồ dùng nào (như đĩa, bát, thìa, ly) cho mỗi vị khách?",
      dialogue: [
        {
          speaker: "Host",
          roleTitle: "Chủ tiệc",
          text: "Hey, can you help me set the dining table? Our guests will arrive in fifteen minutes.",
          textVi: "Này, bạn có thể giúp tôi bày bàn ăn không? Khách sẽ đến trong 15 phút nữa."
        },
        {
          speaker: "Guest",
          roleTitle: "Người hỗ trợ",
          text: "Sure! I will place a clean plate and a soup bowl at each seat.",
          textVi: "Chắc chắn rồi! Tôi sẽ đặt một cái đĩa sạch và một cái bát súp tại mỗi chỗ ngồi."
        },
        {
          speaker: "Host",
          roleTitle: "Chủ tiệc",
          text: "Great! Please remember to place a spoon and a fork next to every plate.",
          textVi: "Tuyệt vời! Nhớ đặt một cái thìa và một cái nĩa cạnh mỗi cái đĩa nhé."
        },
        {
          speaker: "Guest",
          roleTitle: "Người hỗ trợ",
          text: "Understood. I will also bring a glass of water and a tea cup for everyone right now.",
          textVi: "Rõ rồi. Tôi cũng sẽ mang ly nước và tách trà cho mọi người ngay bây giờ."
        }
      ],
      dialogueQuestion: {
        question: "Theo đoạn hội thoại, người hỗ trợ đã chuẩn bị những đồ dùng nào lên bàn ăn?",
        options: [
          "Chỉ mang đĩa mà không cần thìa",
          "Đĩa, bát súp, thìa, nĩa cùng với ly nước và tách trà cho từng khách",
          "Yêu cầu khách tự mang đồ dùng đến",
          "Cất hết ly và đĩa vào tủ bếp"
        ],
        correctAnswer: 1,
        explanation: "Trong đoạn đối thoại, người hỗ trợ sắp xếp đĩa, bát súp, thìa, nĩa và mang thêm ly nước cùng tách trà cho từng vị khách."
      },
      listeningSentence: "Please place a clean plate and a soup bowl at each seat, with a spoon on the side.",
      listeningTranslation: "Làm ơn đặt một cái đĩa sạch và một cái bát súp tại mỗi chỗ ngồi, cùng một cái thìa ở bên cạnh.",
      aiFirstMessage: "Hello! We are hosting a dinner tonight. How should we arrange the tableware like spoons, plates, and glasses on the dining table?",
      aiFirstMessageVi: "Xin chào! Tối nay chúng ta tổ chức tiệc tối. Chúng ta nên sắp xếp các đồ dùng như thìa, đĩa và ly trên bàn ăn như thế nào?",
      suggestedUserResponses: [
        "We should put a plate in the center, a bowl for soup, and a spoon next to it.",
        "I can also place a water glass and a cup on the right side of each plate."
      ]
    };
  }

  if (domain === 'work_career') {
    return {
      topic: "Công Việc & Phỏng Vấn (Workplace & Career)",
      domain: 'work_career',
      situationTitle: "Thảo Luận Dự Án & Trao Đổi Công Việc (Project Collaboration)",
      situationDesc: `Vận dụng các từ vựng công sở (${wordsStr}) vào tình huống trao đổi tiến độ dự án.`,
      aiPartnerRole: "Project Manager (Quản lý dự án)",
      userRole: "Team Member (Thành viên nhóm)",
      speakingPrompt: "Tell me about a challenging project at work and how you communicated with your colleagues to meet tight deadlines.",
      speakingPromptVi: "Hãy chia sẻ về một dự án thử thách trong công việc và cách bạn đã trao đổi với đồng nghiệp để hoàn thành đúng hạn.",
      dialogue: [
        {
          speaker: "Manager",
          roleTitle: "Quản lý",
          text: "Good morning! Let's review our main priorities and deliverables for this week's project.",
          textVi: "Chào buổi sáng! Hãy cùng xem lại các ưu tiên và kết quả cần bàn giao cho dự án tuần này."
        },
        {
          speaker: "Member",
          roleTitle: "Thành viên",
          text: "Sure! I discussed the schedule with our colleagues, and we have completed the core tasks.",
          textVi: "Vâng! Tôi đã thảo luận lịch trình với các đồng nghiệp, và chúng tôi đã hoàn thành các nhiệm vụ cốt lõi."
        },
        {
          speaker: "Manager",
          roleTitle: "Quản lý",
          text: "Impressive. What is our primary focus before tomorrow's client presentation?",
          textVi: "Thật ấn tượng. Trọng tâm chính của chúng ta trước buổi thuyết trình cho khách hàng ngày mai là gì?"
        },
        {
          speaker: "Member",
          roleTitle: "Thành viên",
          text: "We will verify all details to make sure we accomplish our targets without delay.",
          textVi: "Chúng tôi sẽ kiểm tra lại mọi chi tiết để đảm bảo hoàn thành mục tiêu đúng hạn."
        }
      ],
      dialogueQuestion: {
        question: "Theo đoạn hội thoại, nhóm dự án đã làm gì để chuẩn bị cho buổi thuyết trình?",
        options: [
          "Hủy buổi thuyết trình với khách hàng",
          "Thảo luận lịch trình với đồng nghiệp và kiểm tra kỹ lưỡng các chi tiết",
          "Chuyển toàn bộ dự án cho nhóm khác",
          "Lùi hạn chót thêm một tháng"
        ],
        correctAnswer: 1,
        explanation: "Thành viên nhóm cho biết họ đã thảo luận lịch trình với đồng nghiệp và kiểm tra chi tiết để hoàn thành đúng hạn."
      },
      listeningSentence: "I coordinated closely with my colleagues to ensure we met every project milestone.",
      listeningTranslation: "Tôi đã phối hợp chặt chẽ với các đồng nghiệp để đảm bảo chúng tôi đạt được mọi cột mốc dự án.",
      aiFirstMessage: "Hello! Today we are discussing work experience. Could you share how you collaborate with teammates to solve difficult tasks?",
      aiFirstMessageVi: "Xin chào! Hôm nay chúng ta cùng trao đổi về kinh nghiệm làm việc. Bạn có thể chia sẻ cách bạn cộng tác với đồng nghiệp để giải quyết nhiệm vụ khó không?",
      suggestedUserResponses: [
        "In my previous projects, I always maintained open communication with my colleagues.",
        "I took full responsibility to ensure every task was accomplished smoothly."
      ]
    };
  }

  if (domain === 'travel_transport') {
    return {
      topic: "Du Lịch & Di Chuyển (Travel & Hospitality)",
      domain: 'travel_transport',
      situationTitle: "Thủ Tục Chuyến Bay & Nhận Phòng (Airport & Travel)",
      situationDesc: `Vận dụng các từ vựng du lịch (${wordsStr}) vào tình huống làm thủ tục tại sân bay và khách sạn.`,
      aiPartnerRole: "Travel Guide (Hướng dẫn viên)",
      userRole: "Traveler (Hành khách)",
      speakingPrompt: "Describe your experience during your favorite vacation, and explain what steps you take when preparing for a flight or hotel check-in.",
      speakingPromptVi: "Hãy mô tả trải nghiệm trong kỳ nghỉ yêu thích của bạn, và giải thích các bước bạn thực hiện khi chuẩn bị cho chuyến bay hoặc nhận phòng khách sạn.",
      dialogue: [
        {
          speaker: "Guide",
          roleTitle: "Hướng dẫn viên",
          text: "Welcome to our tour! Please keep your passport and travel tickets ready.",
          textVi: "Chào mừng quý khách đến với chuyến tham quan! Vui lòng chuẩn bị sẵn hộ chiếu và vé máy bay."
        },
        {
          speaker: "Traveler",
          roleTitle: "Hành khách",
          text: "Thank you! I have checked my luggage and placed my boarding pass in my bag.",
          textVi: "Cảm ơn bạn! Tôi đã ký gửi hành lý và cất thẻ lên máy bay vào túi xách."
        },
        {
          speaker: "Guide",
          roleTitle: "Hướng dẫn viên",
          text: "Great! Once we arrive at the hotel, we will assist you with the check-in procedure.",
          textVi: "Tuyệt vời! Ngay khi đến khách sạn, chúng tôi sẽ hỗ trợ quý khách làm thủ tục nhận phòng."
        },
        {
          speaker: "Traveler",
          roleTitle: "Hành khách",
          text: "Wonderful! I am really looking forward to a relaxing and memorable trip.",
          textVi: "Thật tuyệt vời! Tôi rất mong chờ một chuyến đi thư giãn và đáng nhớ."
        }
      ],
      dialogueQuestion: {
        question: "Hành khách đã chuẩn bị những gì trước khi khởi hành?",
        options: [
          "Để quên hành lý ở nhà",
          "Kiểm tra hành lý và cất sẵn thẻ lên máy bay cùng hộ chiếu",
          "Hủy chuyến đi vào phút chót",
          "Không làm thủ tục nhận phòng"
        ],
        correctAnswer: 1,
        explanation: "Hành khách đã chuẩn bị sẵn hộ chiếu, ký gửi hành lý và mang thẻ lên máy bay."
      },
      listeningSentence: "Please keep your travel documents and boarding pass ready before entering the gate.",
      listeningTranslation: "Vui lòng chuẩn bị sẵn giấy tờ du lịch và thẻ lên máy bay trước khi vào cửa khởi hành.",
      aiFirstMessage: "Hello! Have you traveled recently? Tell me about your favorite travel destination.",
      aiFirstMessageVi: "Xin chào! Gần đây bạn có đi du lịch không? Hãy chia sẻ về điểm đến bạn yêu thích nhất.",
      suggestedUserResponses: [
        "I really enjoyed my vacation and had an amazing experience exploring new places.",
        "Traveling helps me relax and learn about different cultures."
      ]
    };
  }

  // Default cohesive context matching the actual topic
  return {
    topic: topicName,
    domain: 'general',
    situationTitle: `Giao Tiếp Thực Tế: Chủ Đề ${topicName}`,
    situationDesc: `Vận dụng các từ vựng mới (${wordsStr}) vào cuộc sống hàng ngày một cách tự nhiên.`,
    aiPartnerRole: "AI Conversation Coach",
    userRole: "Learner",
    speakingPrompt: `Could you share your thoughts and real-world experience regarding ${topicName}? How do you apply these words in daily conversations?`,
    speakingPromptVi: `Bạn có thể chia sẻ suy nghĩ và trải nghiệm thực tế của mình về chủ đề ${topicName} không? Bạn áp dụng các từ này như thế nào trong giao tiếp?`,
    dialogue: [
      {
        speaker: "Coach",
        roleTitle: "AI Coach",
        text: `Today we are exploring key expressions related to ${topicName}. How often do you encounter these concepts?`,
        textVi: `Hôm nay chúng ta cùng khám phá các cách diễn đạt then chốt liên quan đến ${topicName}. Bạn có thường gặp những điều này không?`
      },
      {
        speaker: "Learner",
        roleTitle: "Học viên",
        text: `I encounter them quite often in my daily life and studies, and practicing them helps me remember better.`,
        textVi: `Tôi gặp chúng khá thường xuyên trong đời sống và học tập, và luyện tập giúp tôi ghi nhớ tốt hơn.`
      },
      {
        speaker: "Coach",
        roleTitle: "AI Coach",
        text: `That is wonderful! Using them in complete sentences is the best way to master English fluency.`,
        textVi: `Tuyệt vời! Sử dụng chúng trong các câu hoàn chỉnh là cách tốt nhất để làm chủ độ lưu loát tiếng Anh.`
      },
      {
        speaker: "Learner",
        roleTitle: "Học viên",
        text: `I agree completely. I am confident in practicing and expanding my vocabulary step by step.`,
        textVi: `Tôi hoàn toàn đồng ý. Tôi rất tự tin trong việc luyện tập và mở rộng vốn từ từng bước.`
      }
    ],
    dialogueQuestion: {
      question: "Theo đoạn hội thoại, phương pháp tốt nhất để làm chủ từ vựng là gì?",
      options: [
        "Chỉ đọc nhẩm một mình",
        "Sử dụng từ vựng trong các câu hoàn chỉnh và thực hành giao tiếp",
        "Học thuộc lòng từ điển",
        "Không cần ôn tập lại"
      ],
      correctAnswer: 1,
      explanation: "AI Coach nhấn mạnh việc sử dụng từ trong câu hoàn chỉnh là cách tốt nhất để làm chủ từ vựng."
    },
    listeningSentence: `Practicing new vocabulary in real conversational sentences helps you build lasting fluency.`,
    listeningTranslation: `Luyện tập từ vựng mới trong các câu hội thoại thực tế giúp bạn xây dựng độ lưu loát bền vững.`,
    aiFirstMessage: `Hello! Today we are learning vocabulary about ${topicName}. Could you tell me your thoughts on this topic?`,
    aiFirstMessageVi: `Xin chào! Hôm nay chúng ta đang học từ vựng về ${topicName}. Bạn có thể cho tôi biết suy nghĩ của bạn về chủ đề này không?`,
    suggestedUserResponses: [
      `I find this topic very practical and useful for my daily English communication.`,
      `I want to practice using these new words naturally in complete sentences.`
    ]
  };
}
