import React, { useState } from 'react';
import {
  Bot,
  CheckCircle2,
  XCircle,
  PlusCircle,
  BookOpen,
  Languages,
  ListChecks,
  Volume2
} from 'lucide-react';
import { ToeicQuestionItem, ToeicVocabTakeaway } from '../data/toeicTypes';
import { UserProgress } from '../types';
import { toeicVocabulary } from '../data/toeicVocabulary';
import { multiAccentAudio } from '../utils/multiAccentAudio';
import { soundFx } from '../utils/soundFx';

interface ToeicExplanationPanelProps {
  question: ToeicQuestionItem;
  userSelectedIdx?: number | null;
  progress: UserProgress;
  onSaveVocabToLibrary?: (item: ToeicVocabTakeaway) => void;
  aiExplain?: {
    whyCorrect?: string;
    distractorAnalysis?: string;
    testTip?: string;
  } | null;
  loadingAi?: boolean;
  onAskAi?: () => void;
}

export const ToeicExplanationPanel: React.FC<ToeicExplanationPanelProps> = ({
  question,
  userSelectedIdx = null,
  progress,
  onSaveVocabToLibrary,
  aiExplain,
  loadingAi,
  onAskAi
}) => {
  const [activeTab, setActiveTab] = useState<'cases' | 'translation' | 'vocab'>('cases');
  const [savedNoticeKey, setSavedNoticeKey] = useState<string | null>(null);

  const hasTranslationTab = Boolean(
    question.questionVi ||
      question.audioScriptVi ||
      question.dialogueTurns?.some(t => t.textVi) ||
      question.passages?.some(p => p.bodyVi)
  );

  // Use explicit vocabTakeaways if present, or auto-match any curated TOEIC vocab appearing in question/script
  const takeaways: ToeicVocabTakeaway[] = React.useMemo(() => {
    if (question.vocabTakeaways && question.vocabTakeaways.length > 0) {
      return question.vocabTakeaways;
    }
    const hay = [
      question.question,
      question.audioScript || '',
      ...question.options,
      ...(question.dialogueTurns?.map(d => d.text) || []),
      ...(question.passages?.map(p => p.body) || [])
    ]
      .join(' ')
      .toLowerCase();

    return toeicVocabulary
      .filter(tw => new RegExp(`\\b${tw.word.toLowerCase()}\\b`, 'i').test(hay))
      .slice(0, 4)
      .map(tw => ({
        word: tw.word,
        ipa: tw.ipa,
        pos: tw.type,
        meaningVi: tw.meaning,
        vocabId: tw.id
      }));
  }, [question]);

  const learnedSet = React.useMemo(() => new Set(progress.learnedWords || []), [progress.learnedWords]);

  const handleSaveTakeaway = (tk: ToeicVocabTakeaway) => {
    if (!onSaveVocabToLibrary) return;
    soundFx.playCorrect(2);
    onSaveVocabToLibrary(tk);
    setSavedNoticeKey(tk.word);
    setTimeout(() => setSavedNoticeKey(null), 1600);
  };

  return (
    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-slate-900">
      {/* 3-Second Golden Rule Banner */}
      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-black text-amber-950">
        ⚡ Mẹo 3 giây: {question.quickRule3s}
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200/80">
        <button
          onClick={() => { soundFx.playTap(); setActiveTab('cases'); }}
          className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap flex items-center gap-1.5 transition-all ${
            activeTab === 'cases' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          <ListChecks size={13} />
          <span>Giải thích A/B/C/D</span>
        </button>

        <button
          onClick={() => { soundFx.playTap(); setActiveTab('translation'); }}
          className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap flex items-center gap-1.5 transition-all ${
            activeTab === 'translation' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          <Languages size={13} />
          <span>{hasTranslationTab ? 'Dịch Song Ngữ' : 'Dịch Câu Hỏi & Đáp Án'}</span>
        </button>

        {takeaways.length > 0 && (
          <button
            onClick={() => { soundFx.playTap(); setActiveTab('vocab'); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap flex items-center gap-1.5 transition-all ${
              activeTab === 'vocab' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            <BookOpen size={13} />
            <span>Từ vựng trọng tâm ({takeaways.length})</span>
          </button>
        )}
      </div>

      {/* TAB 1: CASE-BY-CASE OPTION EXPLANATIONS */}
      {activeTab === 'cases' && (
        <div className="space-y-2.5">
          {question.questionVi && (
            <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs">
              <strong className="text-indigo-700">🇻🇳 Dịch đề bài:</strong> {question.questionVi}
            </div>
          )}

          <p className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-xl border border-slate-200">
            <strong className="text-slate-900">Tổng kết nhanh: </strong>
            {question.explanationVi}
          </p>

          {/* Per-Option A/B/C/D Case Cards */}
          <div className="space-y-2">
            {question.options.map((opt, idx) => {
              const isCorrect = idx === question.correctAnswer;
              const isChosenWrong = userSelectedIdx === idx && !isCorrect;
              const optVi = question.optionsVi?.[idx];
              const optExp = question.optionExplanations?.[idx];

              return (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border text-xs space-y-1 ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : isChosenWrong
                      ? 'bg-rose-50 border-rose-300 text-rose-950'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-black flex items-center gap-1.5">
                      {isCorrect ? (
                        <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0" />
                      ) : (
                        <XCircle size={14} className={isChosenWrong ? 'text-rose-600 flex-shrink-0' : 'text-slate-400 flex-shrink-0'} />
                      )}
                      <span>{opt}</span>
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black flex-shrink-0 ${
                      isCorrect
                        ? 'bg-emerald-600 text-white'
                        : isChosenWrong
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {isCorrect ? 'ĐÚNG' : isChosenWrong ? 'Bạn chọn' : 'Loại'}
                    </span>
                  </div>

                  {optVi && (
                    <p className="text-[11px] font-semibold text-slate-800 pl-5">
                      🇻🇳 Nghĩa: {optVi}
                    </p>
                  )}

                  {optExp ? (
                    <p className="text-[11px] leading-relaxed pl-5 opacity-95">
                      → {optExp}
                    </p>
                  ) : (
                    !isCorrect && (
                      <p className="text-[11px] pl-5 text-slate-500">
                        → Không phù hợp về ngữ cảnh hoặc ngữ pháp của câu này.
                      </p>
                    )
                  )}
                </div>
              );
            })}
          </div>

          {question.paraphraseNote && (
            <p className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200">
              🔄 Paraphrase ETS: {question.paraphraseNote}
            </p>
          )}
        </div>
      )}

      {/* TAB 2: BILINGUAL TRANSLATION */}
      {activeTab === 'translation' && (
        <div className="space-y-3 text-xs">
          {question.questionVi && (
            <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1">
              <p className="font-bold text-slate-900">❓ Câu hỏi: {question.question}</p>
              <p className="text-emerald-800 font-semibold">🇻🇳 {question.questionVi}</p>
            </div>
          )}

          {/* Listening Multi-Turn Bilingual */}
          {question.dialogueTurns && question.dialogueTurns.length > 0 && (
            <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-2 max-h-64 overflow-y-auto">
              <p className="font-black text-indigo-800">🎧 Lời thoại Hội thoại Song Ngữ:</p>
              {question.dialogueTurns.map((turn, idx) => (
                <div key={idx} className="p-2 rounded-lg bg-slate-50 space-y-0.5">
                  <p className="font-bold text-slate-900">
                    <span className="text-indigo-700">{turn.speaker} ({turn.accent}):</span> {turn.text}
                  </p>
                  {turn.textVi && (
                    <p className="text-emerald-800">🇻🇳 {turn.textVi}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Listening Script Single Bilingual */}
          {question.audioScript && !question.dialogueTurns && (
            <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5">
              <p className="font-black text-indigo-800">🎧 Lời thoại Audio & Dịch nghĩa:</p>
              <p className="text-slate-900 leading-relaxed font-medium">{question.audioScript}</p>
              {question.audioScriptVi && (
                <p className="text-emerald-800 leading-relaxed pt-1 border-t border-slate-100">
                  🇻🇳 {question.audioScriptVi}
                </p>
              )}
            </div>
          )}

          {/* Reading Passages Bilingual */}
          {question.passages && question.passages.length > 0 && (
            <div className="space-y-2.5">
              {question.passages.map((doc, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5">
                  <p className="font-black text-indigo-800">{doc.label} — Bản dịch tiếng Việt</p>
                  {doc.bodyVi ? (
                    <p className="whitespace-pre-line text-slate-700 leading-relaxed">{doc.bodyVi}</p>
                  ) : (
                    <p className="whitespace-pre-line text-slate-600 italic">{doc.body}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: KEY VOCABULARY TO ENROLL INTO LIBRARY */}
      {activeTab === 'vocab' && (
        <div className="space-y-2">
          {takeaways.map((tk, idx) => {
            const matchingExisting = toeicVocabulary.find(
              w => w.id === tk.vocabId || w.word.toLowerCase() === tk.word.toLowerCase()
            );
            const isEnrolled = matchingExisting ? learnedSet.has(matchingExisting.id) : savedNoticeKey === tk.word;

            return (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-black text-sm text-indigo-800">{tk.word}</span>
                    {tk.ipa && <span className="text-[11px] font-mono text-slate-400">{tk.ipa}</span>}
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-bold">
                      {tk.pos}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 mt-0.5">{tk.meaningVi}</p>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={() => {
                      soundFx.playTap(0.2);
                      multiAccentAudio.speakSingle(tk.word, { accent: 'US', rate: 0.92 });
                    }}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-indigo-100 text-indigo-700"
                    title="Nghe phát âm"
                  >
                    <Volume2 size={14} />
                  </button>

                  {onSaveVocabToLibrary && (
                    <button
                      onClick={() => handleSaveTakeaway(tk)}
                      disabled={isEnrolled}
                      className={`px-2.5 py-1.5 rounded-xl font-black text-[11px] flex items-center gap-1 transition-all ${
                        isEnrolled
                          ? 'bg-emerald-100 text-emerald-800 cursor-default'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm active:scale-95'
                      }`}
                    >
                      {isEnrolled ? <CheckCircle2 size={12} /> : <PlusCircle size={12} />}
                      <span>{isEnrolled ? 'Đã lưu Thư viện' : 'Lưu Thư viện'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* AI Tutor Response & Trigger */}
      {aiExplain && (
        <div className="p-3 rounded-xl bg-white border border-indigo-200 text-xs space-y-1 text-slate-700">
          <p className="font-black text-indigo-700">🤖 Phân tích chuyên sâu từ Gia sư AI:</p>
          {aiExplain.whyCorrect && <p>{aiExplain.whyCorrect}</p>}
          {aiExplain.distractorAnalysis && <p className="text-slate-600 whitespace-pre-line">{aiExplain.distractorAnalysis}</p>}
          {aiExplain.testTip && <p className="text-indigo-800 font-semibold">💡 Mẹo thi thật: {aiExplain.testTip}</p>}
        </div>
      )}

      {onAskAi && (
        <div className="pt-1">
          <button
            onClick={onAskAi}
            disabled={loadingAi}
            className="px-3.5 py-2 rounded-xl bg-white border border-indigo-200 hover:bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center gap-1.5"
          >
            <Bot size={15} />
            <span>{loadingAi ? 'AI đang phân tích từng đáp án...' : 'Hỏi Gia Sư AI Phân Tích Sâu'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
