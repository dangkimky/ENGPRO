import {
  ToeicPartNumber,
  ToeicStudyPlanConfig,
  ToeicTargetScore,
  ToeicTierLevel,
  UserProgress
} from '../types';

export interface GateCheckResult {
  id: 'vocab_srs' | 'part_accuracy' | 'reading_pacing' | 'mock_consistency';
  title: string;
  passed: boolean;
  scorePct: number; // 0-100
  detail: string;
  remediationAction?: {
    label: string;
    targetView: string;
    focusPart?: ToeicPartNumber;
  };
}

export interface ReadinessEvaluation {
  targetScore: ToeicTargetScore;
  readinessPct: number; // 0-100 weighted overall
  isCertifiedReady: boolean;
  predictedScore: number;
  gates: GateCheckResult[];
}

export interface TargetThresholds {
  requiredVocabCount: number;
  partFloorAccuracy: number; // e.g., 65% for 600, 78% for 750
  maxReadingMinutes: number;
  safetyBuffer: number; // +30 points over target
}

export const TARGET_THRESHOLDS: Record<ToeicTargetScore, TargetThresholds> = {
  450: { requiredVocabCount: 150, partFloorAccuracy: 55, maxReadingMinutes: 75, safetyBuffer: 25 },
  600: { requiredVocabCount: 300, partFloorAccuracy: 68, maxReadingMinutes: 75, safetyBuffer: 30 },
  750: { requiredVocabCount: 450, partFloorAccuracy: 78, maxReadingMinutes: 73, safetyBuffer: 30 },
  850: { requiredVocabCount: 600, partFloorAccuracy: 85, maxReadingMinutes: 70, safetyBuffer: 30 },
  990: { requiredVocabCount: 750, partFloorAccuracy: 92, maxReadingMinutes: 68, safetyBuffer: 0 }
};

/**
 * Computes the 4 non-negotiable Outcome Assurance Gates for a learner's target TOEIC score.
 */
export function evaluateToeicReadiness(
  progress: UserProgress,
  toeicVocabIds: number[] = []
): ReadinessEvaluation {
  const targetScore: ToeicTargetScore = progress.toeicTargetScore || 600;
  const rules = TARGET_THRESHOLDS[targetScore];

  // Gate 1: Core TOEIC Vocabulary Retention in SM-2 SRS
  const learnedSet = new Set([...(progress.learnedWords || []), ...(progress.knownWords || [])]);
  const toeicLearnedCount = toeicVocabIds.length > 0
    ? toeicVocabIds.filter(id => learnedSet.has(id)).length
    : learnedSet.size;
  const vocabRatio = Math.min(1, toeicLearnedCount / Math.max(1, rules.requiredVocabCount));
  const vocabPct = Math.round(vocabRatio * 100);
  const vocabPassed = vocabPct >= 85;

  // Gate 2: Part-by-Part Accuracy Floor (Parts 1..7)
  const partStats = progress.toeicPartStats || {};
  const attemptedParts = ([1, 2, 3, 4, 5, 6, 7] as ToeicPartNumber[]).filter(
    p => (partStats[p]?.attempted || 0) >= 3
  );

  let weakestPart: ToeicPartNumber | null = null;
  let lowestPartAcc = 100;
  let totalCorrect = 0;
  let totalAttempted = 0;

  attemptedParts.forEach(p => {
    const st = partStats[p]!;
    const acc = Math.round((st.correct / st.attempted) * 100);
    totalCorrect += st.correct;
    totalAttempted += st.attempted;
    if (acc < lowestPartAcc) {
      lowestPartAcc = acc;
      weakestPart = p;
    }
  });

  const avgAccuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
  const partFloorPassed =
    attemptedParts.length >= 4 && lowestPartAcc >= rules.partFloorAccuracy;
  const partScorePct = attemptedParts.length === 0
    ? 0
    : Math.min(100, Math.round((lowestPartAcc / rules.partFloorAccuracy) * 100));

  // Gate 3: Reading Pacing Discipline (<= 75 min pace, avg <= 45 sec/question)
  const history = (progress.toeicHistory || []).filter(h => h.mode !== 'diagnostic');
  const latestExam = history[0];
  const readingPaceOk = latestExam
    ? latestExam.readingTimeSpentSec <= rules.maxReadingMinutes * 60
    : false;
  const readingAvgSec = [5, 6, 7]
    .map(p => partStats[p as ToeicPartNumber]?.avgTimeSec || 0)
    .filter(s => s > 0);
  const meanReadingSec = readingAvgSec.length > 0
    ? Math.round(readingAvgSec.reduce((a, b) => a + b, 0) / readingAvgSec.length)
    : 0;
  const pacingPassed = readingPaceOk || (meanReadingSec > 0 && meanReadingSec <= 42 && attemptedParts.includes(7));
  const pacingPct = pacingPassed ? 100 : meanReadingSec > 0 ? Math.max(25, Math.min(95, Math.round((42 / meanReadingSec) * 100))) : 0;

  // Gate 4: Mock Exam Consistency (>= 2 consecutive exams >= target + buffer)
  const requiredBench = Math.min(990, targetScore + rules.safetyBuffer);
  const recentExams = history.slice(0, 2);
  const passingCount = recentExams.filter(ex => ex.totalScore >= requiredBench).length;
  const mockPassed = recentExams.length >= 2 && passingCount === 2;
  const mockPct = recentExams.length === 0
    ? 0
    : Math.min(100, Math.round((passingCount / 2) * 70 + (recentExams[0].totalScore / requiredBench) * 30));

  const gates: GateCheckResult[] = [
    {
      id: 'vocab_srs',
      title: 'Cổng 1: Vốn Từ Vựng ETS Cốt Lõi',
      passed: vocabPassed,
      scorePct: vocabPct,
      detail: `Đã làm chủ ${toeicLearnedCount}/${rules.requiredVocabCount} từ mục tiêu (yêu cầu ≥ 85%).`,
      remediationAction: vocabPassed
        ? undefined
        : { label: 'Nạp nhanh từ TOEIC (Swipe 5s)', targetView: 'swipe_vocab' }
    },
    {
      id: 'part_accuracy',
      title: 'Cổng 2: Độ Chính Xác Đồng Đều 7 Parts',
      passed: partFloorPassed,
      scorePct: partScorePct,
      detail: attemptedParts.length < 4
        ? `Mới luyện ${attemptedParts.length}/7 Parts (cần tối thiểu 4 Parts để kiểm định).`
        : `Part yếu nhất: Part ${weakestPart} (${lowestPartAcc}% — sàn yêu cầu ${rules.partFloorAccuracy}%).`,
      remediationAction: partFloorPassed
        ? undefined
        : {
            label: weakestPart ? `Vá ngay lỗ hổng Part ${weakestPart}` : 'Luyện Part 1–7 ngay',
            targetView: 'toeic_part_trainer',
            focusPart: weakestPart || 5
          }
    },
    {
      id: 'reading_pacing',
      title: 'Cổng 3: Kỷ Luật Tốc Độ Đọc (10-8-55)',
      passed: pacingPassed,
      scorePct: pacingPct,
      detail: meanReadingSec > 0
        ? `Tốc độ trung bình: ${meanReadingSec}s/câu Reading (chuẩn ≤ 42s/câu).`
        : 'Chưa có dữ liệu đo tốc độ Reading (hãy làm Part 5 Sniper hoặc Đề thi thử).',
      remediationAction: pacingPassed
        ? undefined
        : { label: 'Luyện Bắn Tỉa Part 5 (15s/câu)', targetView: 'toeic_part_trainer', focusPart: 5 }
    },
    {
      id: 'mock_consistency',
      title: 'Cổng 4: Phong Độ Thi Thử Ổn Định (2 Đề)',
      passed: mockPassed,
      scorePct: mockPct,
      detail: `Đạt ${passingCount}/2 bài thi thử liên tiếp đạt ≥ ${requiredBench} điểm (mục tiêu +${rules.safetyBuffer} dự phòng).`,
      remediationAction: mockPassed
        ? undefined
        : { label: 'Vào Phòng Thi Thử TOEIC CBT', targetView: 'toeic_exam' }
    }
  ];

  const readinessPct = Math.round(
    vocabPct * 0.25 + partScorePct * 0.3 + pacingPct * 0.2 + mockPct * 0.25
  );

  const predictedScore = latestExam
    ? latestExam.totalScore
    : progress.toeicDiagnostic?.estimatedScore ||
      Math.max(200, Math.min(960, Math.round(250 + (avgAccuracy / 100) * 620)));

  return {
    targetScore,
    readinessPct,
    isCertifiedReady: gates.every(g => g.passed),
    predictedScore,
    gates
  };
}

/**
 * Evaluates Reading pacing compliance using the TOEIC 10-8-55 strategy
 * (Part 5: ~20s/q, Part 6: ~30s/q, Part 7: ~61s/q).
 */
export function evaluatePartPacing(part: ToeicPartNumber, elapsedSec: number, questionsAnswered: number): {
  status: 'fast' | 'on_track' | 'slow';
  secPerQuestion: number;
  budgetSecPerQ: number;
} {
  const budgets: Record<ToeicPartNumber, number> = {
    1: 15,
    2: 12,
    3: 25,
    4: 25,
    5: 25,
    6: 35,
    7: 62
  };
  const budgetSecPerQ = budgets[part];
  const count = Math.max(1, questionsAnswered);
  const secPerQuestion = Math.round(elapsedSec / count);

  if (secPerQuestion <= budgetSecPerQ * 0.8) {
    return { status: 'fast', secPerQuestion, budgetSecPerQ };
  }
  if (secPerQuestion <= budgetSecPerQ * 1.15) {
    return { status: 'on_track', secPerQuestion, budgetSecPerQ };
  }
  return { status: 'slow', secPerQuestion, budgetSecPerQ };
}

export interface StudyDayTask {
  dayIndex: number;
  phaseLabel: string;
  title: string;
  listeningTask: string;
  readingTask: string;
  vocabTarget: number;
  recommendedView: 'toeic_part_trainer' | 'toeic_exam' | 'swipe_vocab' | 'weakness_notebook';
  focusPart?: ToeicPartNumber;
  isBossOrMockDay: boolean;
}

export interface PlanTemplatePreset {
  id: ToeicStudyPlanConfig['planId'];
  title: string;
  subtitle: string;
  durationDays: number;
  recommendedDailyMins: number;
  defaultTarget: ToeicTargetScore;
  badge: string;
}

export const TOEIC_STUDY_PRESETS: PlanTemplatePreset[] = [
  {
    id: 'crash_30',
    title: 'Kế hoạch A: Cấp Tốc 30 Ngày Vượt Vũ Môn',
    subtitle: 'Tăng +150–200 điểm gấp cho kỳ thi cận kề bằng Part 5 Sniper & Luyện Đề Cuối Tuần.',
    durationDays: 30,
    recommendedDailyMins: 45,
    defaultTarget: 600,
    badge: '🔥 Cấp tốc'
  },
  {
    id: 'foundation_45',
    title: 'Kế hoạch D: Mất Gốc Lên 450+ (45 Ngày)',
    subtitle: 'Chắc 400 từ sống còn, 8 từ loại cơ bản và bắt khóa Part 1–2 không áp lực.',
    durationDays: 45,
    recommendedDailyMins: 20,
    defaultTarget: 450,
    badge: '🌱 Mất gốc'
  },
  {
    id: 'steady_60',
    title: 'Kế hoạch B: Vững Vàng 60 Ngày Chuẩn 600+',
    subtitle: 'Chuẩn tốt nghiệp Đại học & tuyển dụng: cân bằng Listening/Reading + SM-2 SRS.',
    durationDays: 60,
    recommendedDailyMins: 30,
    defaultTarget: 600,
    badge: '🎯 Phổ biến nhất'
  },
  {
    id: 'mastery_90',
    title: 'Kế hoạch C: Tinh Anh 90 Ngày (800 → 990)',
    subtitle: 'Nghe 1.15x đa giọng UK/AU/CA, đọc chéo Triple Passages Part 7 dưới 50 phút.',
    durationDays: 90,
    recommendedDailyMins: 45,
    defaultTarget: 850,
    badge: '👑 Thủ khoa'
  }
];

/**
 * Generates an actionable day-by-day TOEIC Listening & Reading schedule tailored to plan & target.
 */
export function generateToeicSchedule(
  planId: ToeicStudyPlanConfig['planId'],
  totalDays: number,
  targetScore: ToeicTargetScore
): StudyDayTask[] {
  const days: StudyDayTask[] = [];
  const tierHint: ToeicTierLevel = targetScore >= 850 ? 5 : targetScore >= 750 ? 4 : targetScore >= 600 ? 3 : 2;

  for (let d = 1; d <= totalDays; d++) {
    const isEndTaper = totalDays - d < 7;
    const isWeeklyMock = d % 7 === 0;
    const cycleDay = (d - 1) % 7;

    if (isEndTaper) {
      const taperStep = 7 - (totalDays - d);
      days.push({
        dayIndex: d,
        phaseLabel: 'Nước Rút 7 Ngày Cuối',
        title: taperStep === 7
          ? 'Ngày 7: Thư giãn não bộ & Chuẩn bị phòng thi'
          : taperStep <= 4
          ? `Ngày ${d}: Tổng ôn Sổ Bẫy & Giữ nhịp thi`
          : `Ngày ${d}: Ôn nhẹ Paraphrase & Thẻ SRS`,
        listeningTask: taperStep === 7 ? 'Nghe nhạc/podcast nhẹ 10 phút' : 'Ôn Part 2 bẫy đồng âm (15 câu)',
        readingTask: taperStep <= 4 ? 'Áp dụng quy tắc 10-8-55 giải 1 đề rút gọn' : 'Xem lại công thức giải nhanh Part 5',
        vocabTarget: taperStep === 7 ? 0 : 15,
        recommendedView: taperStep <= 4 ? 'toeic_exam' : 'weakness_notebook',
        isBossOrMockDay: taperStep === 2
      });
      continue;
    }

    if (isWeeklyMock) {
      days.push({
        dayIndex: d,
        phaseLabel: `Tuần ${Math.ceil(d / 7)} • Kiểm Định`,
        title: `Ngày ${d}: Thi Thử Tổng Hợp & Phân Tích Radar`,
        listeningTask: 'Chạy mạch Part 1–4 Strict Mode (không tua lại)',
        readingTask: 'Hoàn thành Part 5–7 theo đồng hồ đếm ngược',
        vocabTarget: 10,
        recommendedView: 'toeic_exam',
        isBossOrMockDay: true
      });
      continue;
    }

    const focusRotation: {
      title: string;
      listening: string;
      reading: string;
      part: ToeicPartNumber;
      view: StudyDayTask['recommendedView'];
    }[] = [
      {
        title: 'Từ vựng ETS + Phản xạ Part 1 & Part 5 Word Form',
        listening: 'Part 1 Tranh minh họa (10 câu bẫy bị động)',
        reading: 'Part 5 Sniper Blitz: Phân biệt Danh/Động/Tính/Trạng',
        part: 5,
        view: 'toeic_part_trainer'
      },
      {
        title: 'Săn bẫy Wh-/Gián tiếp Part 2 & Mệnh đề quan hệ',
        listening: 'Part 2 Audio Đa Giọng UK/AU (15 câu)',
        reading: 'Part 5 Ngữ pháp: Mệnh đề quan hệ & Rút gọn',
        part: 2,
        view: 'toeic_part_trainer'
      },
      {
        title: 'Hội thoại Part 3 Kèm Biểu Đồ & Đọc Email Part 6',
        listening: 'Part 3 Hội thoại 2-3 người + Đọc bảng biểu',
        reading: 'Part 6 Điền từ & Chèn câu vào đoạn văn',
        part: 3,
        view: 'toeic_part_trainer'
      },
      {
        title: 'Nạp Siêu Tốc Từ Vựng Paraphrase & Ôn SRS',
        listening: 'Nghe lặp 20 cụm Paraphrase ETS hay gặp',
        reading: 'Swipe Vocab 20 từ doanh nghiệp + Micro-Quiz 5s',
        part: 7,
        view: 'swipe_vocab'
      },
      {
        title: 'Bài nói Part 4 & Đọc Đơn/Kép Part 7',
        listening: 'Part 4 Thông báo sân bay, cuộc họp, bản tin',
        reading: targetScore >= 600 ? 'Part 7 Đoạn Kép đối chiếu Email & Hóa đơn' : 'Part 7 Đoạn Đơn: Notice & Memo',
        part: 7,
        view: 'toeic_part_trainer'
      },
      {
        title: 'Vá Lỗ Hổng Từ Sổ Tay Bẫy Cá Nhân',
        listening: 'Nghe lại các câu sai trong tuần ở tốc độ 1.1x',
        reading: `Ôn Sổ Tay Bẫy TOEIC (Cấp ${tierHint}) & Luyện lại câu sai`,
        part: 6,
        view: 'weakness_notebook'
      }
    ];

    const spec = focusRotation[cycleDay % focusRotation.length];
    days.push({
      dayIndex: d,
      phaseLabel: `Tuần ${Math.ceil(d / 7)} • ${planId === 'crash_30' ? 'Tăng Tốc' : 'Xây Nền'}`,
      title: `Ngày ${d}: ${spec.title}`,
      listeningTask: spec.listening,
      readingTask: spec.reading,
      vocabTarget: planId === 'foundation_45' ? 12 : 20,
      recommendedView: spec.view,
      focusPart: spec.part,
      isBossOrMockDay: false
    });
  }

  return days;
}
