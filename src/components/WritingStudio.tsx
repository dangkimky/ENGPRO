import React, { useState } from 'react';
import { 
  FileText, 
  Send, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  BookOpen, 
  Lightbulb, 
  HelpCircle,
  Copy,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { WritingEvaluationResult } from '../types';
import { vstepMockExams } from '../data/vstepExams';
import { gradeWritingAI } from '../services/aiService';

interface WritingStudioProps {
  onBack: () => void;
}

export const WritingStudio: React.FC<WritingStudioProps> = ({ onBack }) => {
  const defaultTask = vstepMockExams[0].writingPrompts[1]; // Task 2 Essay
  const [selectedTask, setSelectedTask] = useState(defaultTask);
  const [essay, setEssay] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WritingEvaluationResult | null>(null);
  const [showSamples, setShowSamples] = useState(false);
  const [activeSampleBand, setActiveSampleBand] = useState<'B2' | 'C1'>('B2');

  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;
  const isWordCountSufficient = wordCount >= selectedTask.requiredWordCount;

  const handleGrade = async () => {
    if (wordCount < 30) {
      alert("Bài viết của bạn quá ngắn (tối thiểu 30 từ để AI có thể đánh giá).");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const data = await gradeWritingAI(selectedTask.taskType, selectedTask.prompt, essay);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      alert("Không thể chấm bài lúc này: " + (err.message || "Lỗi kết nối AI"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-6 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-indigo-600 rounded-2xl">
              <FileText size={24} className="text-white" />
            </span>
            <h1 className="text-2xl font-black">VSTEP Writing Studio & AI Grader</h1>
          </div>
          <p className="text-sm text-slate-300">
            Luyện viết Task 1 (Thư tín) & Task 2 (Luận tranh luận) • Chấm theo 4 tiêu chí chuẩn Rubric VSTEP
          </p>
        </div>

        <button 
          onClick={onBack}
          className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-colors"
        >
          Trở về Dashboard
        </button>
      </div>

      {/* Task Switcher */}
      <div className="flex gap-3">
        {vstepMockExams[0].writingPrompts.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              setSelectedTask(p);
              setResult(null);
            }}
            className={`flex-1 p-4 rounded-2xl border text-left transition-all ${
              selectedTask.id === p.id 
                ? 'bg-white border-indigo-600 shadow-md ring-2 ring-indigo-600/20' 
                : 'bg-white/80 border-slate-200 hover:border-slate-300 text-slate-600'
            }`}
          >
            <div className="flex justify-between items-center">
              <span className={`text-xs font-black uppercase tracking-wider ${
                selectedTask.id === p.id ? 'text-indigo-600' : 'text-slate-400'
              }`}>
                {p.taskType === 'task1' ? 'VSTEP Task 1 (Thư tín)' : 'VSTEP Task 2 (Bài luận)'}
              </span>
              <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-bold">
                Tối thiểu {p.requiredWordCount} từ
              </span>
            </div>
            <h3 className="font-bold text-slate-800 text-base mt-1 line-clamp-1">{p.title}</h3>
          </button>
        ))}
      </div>

      {/* Main Working Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Prompt & Essay Input */}
        <div className="lg:col-span-7 space-y-4">
          {/* Prompt Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
                <BookOpen size={20} className="text-indigo-600" />
                Đề bài
              </h3>
              <button 
                onClick={() => setShowSamples(!showSamples)}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
              >
                <Lightbulb size={16} />
                {showSamples ? 'Ẩn bài mẫu' : 'Xem bài mẫu B2 / C1'}
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 font-medium text-slate-700 whitespace-pre-wrap leading-relaxed text-sm">
              {selectedTask.prompt}
            </div>

            {/* Expandable Model Answers */}
            {showSamples && (
              <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 space-y-3 animate-fade-in text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-indigo-950">Bài viết mẫu tham khảo:</span>
                  <div className="flex gap-1 bg-white p-1 rounded-xl border border-indigo-200">
                    <button 
                      onClick={() => setActiveSampleBand('B2')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        activeSampleBand === 'B2' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Band B2 (6.0 - 7.5)
                    </button>
                    <button 
                      onClick={() => setActiveSampleBand('C1')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        activeSampleBand === 'C1' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Band C1 (8.0 - 9.5)
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-white rounded-xl border border-indigo-100 font-normal text-slate-800 max-h-56 overflow-y-auto whitespace-pre-wrap text-xs leading-relaxed">
                  {activeSampleBand === 'B2' ? selectedTask.sampleBandB2 : selectedTask.sampleBandC1}
                </div>
              </div>
            )}
          </div>

          {/* Writing Editor */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 text-sm">Bài làm của bạn:</span>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                  isWordCountSufficient 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  {wordCount} / {selectedTask.requiredWordCount} từ
                </span>
              </div>
            </div>

            <textarea
              rows={14}
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
              placeholder="Nhập bài luận hoặc thư của bạn bằng tiếng Anh vào đây..."
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-sm leading-relaxed text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all resize-y"
            />

            <div className="flex items-center justify-between pt-2">
              <button 
                onClick={() => setEssay('')}
                className="text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                Xóa bài viết
              </button>

              <button
                onClick={handleGrade}
                disabled={loading || wordCount < 30}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-2xl font-bold text-sm flex items-center gap-2 transition-all shadow-md shadow-indigo-100"
              >
                {loading ? (
                  <>
                    <RefreshCw size={18} className="animate-spin" />
                    <span>AI đang chấm bài...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    <span>Chấm điểm với AI Groq</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: AI Grading Results */}
        <div className="lg:col-span-5 space-y-4">
          {!result && !loading && (
            <div className="bg-white p-8 rounded-3xl border border-dashed border-slate-300 text-center space-y-3 text-slate-500">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                <Award size={32} />
              </div>
              <h4 className="font-bold text-slate-800 text-base">Chưa có kết quả chấm bài</h4>
              <p className="text-xs leading-relaxed">
                Sau khi viết bài, hãy nhấn nút <strong>"Chấm điểm với AI Groq"</strong> để nhận báo cáo phân tích 4 tiêu chuẩn VSTEP, sửa lỗi ngữ pháp và nhận gợi ý nâng band.
              </p>
            </div>
          )}

          {loading && (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
              <div className="w-14 h-14 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto animate-pulse">
                <RefreshCw size={28} className="animate-spin" />
              </div>
              <h4 className="font-bold text-slate-800 text-base">Đang phân tích bài viết theo chuẩn VSTEP...</h4>
              <p className="text-xs text-slate-400">
                AI đang rà soát Task Achievement, Cohesion, Từ vựng, và Cấu trúc ngữ pháp...
              </p>
            </div>
          )}

          {result && (
            <div className="space-y-4 animate-fade-in">
              {/* Overall Score Box */}
              <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white p-6 rounded-3xl shadow-xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-indigo-200 uppercase tracking-wider">Điểm Tổng Kết VSTEP</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black">{result.overallScore}</span>
                    <span className="text-xl text-indigo-200 font-bold">/ 10.0</span>
                  </div>
                  <span className="inline-block mt-1 px-3 py-0.5 bg-white/20 rounded-full text-xs font-bold">
                    Trình độ tương đương: {result.cefrLevel}
                  </span>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                  <Award size={36} className="text-yellow-300" />
                </div>
              </div>

              {/* 4 Rubric Criteria Breakdown */}
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                <h4 className="font-black text-slate-800 text-sm uppercase tracking-wider">Điểm thành phần (Rubric):</h4>
                
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-600">Task Fulfillment</span>
                      <span className="text-indigo-600 font-black">{result.criteria.taskAchievement.score}/10</span>
                    </div>
                    <p className="text-slate-500 mt-1 text-[11px] line-clamp-2">{result.criteria.taskAchievement.comment}</p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-600">Organization</span>
                      <span className="text-indigo-600 font-black">{result.criteria.organization.score}/10</span>
                    </div>
                    <p className="text-slate-500 mt-1 text-[11px] line-clamp-2">{result.criteria.organization.comment}</p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-600">Lexical Resource</span>
                      <span className="text-indigo-600 font-black">{result.criteria.vocabulary.score}/10</span>
                    </div>
                    <p className="text-slate-500 mt-1 text-[11px] line-clamp-2">{result.criteria.vocabulary.comment}</p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-600">Grammar & Accuracy</span>
                      <span className="text-indigo-600 font-black">{result.criteria.grammar.score}/10</span>
                    </div>
                    <p className="text-slate-500 mt-1 text-[11px] line-clamp-2">{result.criteria.grammar.comment}</p>
                  </div>
                </div>
              </div>

              {/* Line-by-Line Sentence Corrections */}
              {result.sentenceCorrections && result.sentenceCorrections.length > 0 && (
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                  <h4 className="font-black text-slate-800 text-sm flex items-center gap-1.5">
                    <AlertCircle size={16} className="text-amber-500" />
                    Sửa lỗi câu chi tiết ({result.sentenceCorrections.length} lỗi):
                  </h4>

                  <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                    {result.sentenceCorrections.map((sc, i) => (
                      <div key={i} className="p-3 bg-amber-50/50 rounded-2xl border border-amber-200/60 text-xs space-y-1">
                        <div className="text-red-600 font-medium line-through">
                          "{sc.original}"
                        </div>
                        <div className="text-emerald-700 font-bold flex items-center gap-1">
                          <CheckCircle2 size={13} className="shrink-0" />
                          "{sc.corrected}"
                        </div>
                        <p className="text-slate-600 text-[11px] italic pt-0.5">
                          💡 {sc.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* General Advice */}
              {result.advice && (
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-900 text-xs space-y-1">
                  <span className="font-bold flex items-center gap-1">
                    <Lightbulb size={15} />
                    Lời khuyên từ giám khảo:
                  </span>
                  <p className="leading-relaxed">{result.advice}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
