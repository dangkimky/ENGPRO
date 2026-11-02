import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ArrowLeft, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Bookmark, 
  BookmarkCheck, 
  Type, 
  Eye, 
  EyeOff, 
  Award, 
  Search, 
  Clock, 
  ChevronRight, 
  Check, 
  Layers, 
  Zap,
  HelpCircle,
  Settings2,
  Maximize2
} from 'lucide-react';
import { STORIES_DATA, StoryItem, StorySentence, StoryVocabulary } from '../data/storiesData';

export interface InteractiveReaderProps {
  onBack: () => void;
  onAddWordToLibrary?: (word: { word: string; meaning: string; ipa: string; type: string; topic: string }) => void;
  onAddXp?: (xp: number) => void;
}

type ReaderTheme = 'light' | 'sepia' | 'dark';
type ReaderFontSize = 'sm' | 'base' | 'lg' | 'xl';
type ReadingMode = 'parallel' | 'immersion';

export const InteractiveReader: React.FC<InteractiveReaderProps> = ({
  onBack,
  onAddWordToLibrary,
  onAddXp
}) => {
  // Selected Story
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [filterGenre, setFilterGenre] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Reader Settings
  const [theme, setTheme] = useState<ReaderTheme>('sepia');
  const [fontSize, setFontSize] = useState<ReaderFontSize>('base');
  const [readingMode, setReadingMode] = useState<ReadingMode>('parallel');
  const [speechRate, setSpeechRate] = useState<number>(1.0);

  // Audio Playback
  const [isPlayingAll, setIsPlayingAll] = useState<boolean>(false);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState<number>(-1);
  const sentenceRefs = useRef<{ [id: number]: HTMLDivElement | null }>({});

  // Word Inspector Modal / Card
  const [inspectedWord, setInspectedWord] = useState<{
    word: string;
    cleanWord: string;
    ipa?: string;
    type?: string;
    meaning?: string;
    context?: string;
  } | null>(null);

  // Saved Words tracker for visual feedback
  const [savedWordNames, setSavedWordNames] = useState<string[]>([]);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Comprehension Quiz State
  const [showQuizModal, setShowQuizModal] = useState<boolean>(false);
  const [quizAnswers, setQuizAnswers] = useState<{ [qIndex: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  // Filtered stories
  const filteredStories = STORIES_DATA.filter(s => {
    const matchesGenre = filterGenre === 'All' || s.genre === filterGenre;
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.titleVi.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGenre && matchesSearch;
  });

  // Handle SpeechSynthesis audio
  const stopAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAll(false);
    setCurrentSentenceIndex(-1);
  };

  const speakSentence = (sentence: StorySentence, index: number, autoNext = false) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert("Trình duyệt không hỗ trợ Web Speech API.");
      return;
    }

    window.speechSynthesis.cancel();
    setCurrentSentenceIndex(index);

    // Scroll smoothly to sentence
    const el = sentenceRefs.current[sentence.id];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    const utterance = new SpeechSynthesisUtterance(sentence.en);
    utterance.lang = 'en-US';
    utterance.rate = speechRate;

    utterance.onend = () => {
      if (autoNext && selectedStory && index + 1 < selectedStory.sentences.length) {
        speakSentence(selectedStory.sentences[index + 1], index + 1, true);
      } else {
        setIsPlayingAll(false);
        setCurrentSentenceIndex(-1);
      }
    };

    utterance.onerror = () => {
      setIsPlayingAll(false);
      setCurrentSentenceIndex(-1);
    };

    window.speechSynthesis.speak(utterance);
  };

  const togglePlayAll = () => {
    if (isPlayingAll) {
      stopAudio();
    } else {
      if (!selectedStory || selectedStory.sentences.length === 0) return;
      setIsPlayingAll(true);
      const startIdx = currentSentenceIndex >= 0 ? currentSentenceIndex : 0;
      speakSentence(selectedStory.sentences[startIdx], startIdx, true);
    }
  };

  const speakWord = (wordText: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(wordText);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Inspect Word on Tap
  const handleWordClick = (rawWord: string, contextSentence: string) => {
    const clean = rawWord.replace(/[^a-zA-Z]/g, '').trim();
    if (!clean) return;

    speakWord(clean);

    // Find if it matches one of our key vocabularies
    const foundVocab = selectedStory?.keyVocabulary.find(
      v => v.word.toLowerCase() === clean.toLowerCase()
    );

    if (foundVocab) {
      setInspectedWord({
        word: foundVocab.word,
        cleanWord: clean,
        ipa: foundVocab.ipa,
        type: foundVocab.type,
        meaning: foundVocab.meaning,
        context: foundVocab.contextSentence
      });
    } else {
      // General vocabulary lookup
      setInspectedWord({
        word: clean,
        cleanWord: clean,
        ipa: `/${clean.toLowerCase()}/`,
        type: 'word',
        meaning: `Từ vựng trong ngữ cảnh truyện: "${clean}"`,
        context: contextSentence
      });
    }
  };

  // Save word to User's Learned SRS Library
  const handleSaveToSrs = (wordObj: { word: string; meaning: string; ipa: string; type: string }) => {
    onAddWordToLibrary?.({
      word: wordObj.word,
      meaning: wordObj.meaning,
      ipa: wordObj.ipa,
      type: wordObj.type,
      topic: selectedStory?.title || 'Story Literature'
    });

    setSavedWordNames(prev => [...prev, wordObj.word.toLowerCase()]);
    setSaveToast(`Đã lưu "${wordObj.word}" vào Thư viện SRS! Hệ thống sẽ đưa vào phiên ôn 15' sắp tới.`);
    setTimeout(() => setSaveToast(null), 3500);
  };

  // Submit Quiz
  const handleSelectQuizAnswer = (qIdx: number, optIdx: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleSubmitQuiz = () => {
    if (!selectedStory) return;
    let correctCount = 0;
    selectedStory.quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });

    setQuizScore(correctCount);
    setQuizSubmitted(true);

    if (correctCount >= 2) {
      onAddXp?.(30);
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  };

  // Cleanup audio when unmounting
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Theme Styling Helper
  const getThemeClasses = () => {
    switch (theme) {
      case 'sepia':
        return {
          wrapper: 'bg-[#fbf0d9] text-[#433422]',
          card: 'bg-[#f4e4c1] border-[#dfcca4]',
          header: 'bg-[#f4e4c1]/90 border-[#dfcca4] text-[#433422]',
          sentenceBg: 'hover:bg-[#edd8af]/60',
          activeSentenceBg: 'bg-[#edd8af] border-l-4 border-amber-600 shadow-sm',
          translationText: 'text-[#6b583e]',
          highlightWord: 'text-amber-800 hover:bg-amber-200/70',
          badge: 'bg-amber-100 text-amber-900 border-amber-300'
        };
      case 'dark':
        return {
          wrapper: 'bg-slate-950 text-slate-100',
          card: 'bg-slate-900 border-slate-800',
          header: 'bg-slate-900/90 border-slate-800 text-white',
          sentenceBg: 'hover:bg-slate-800/50',
          activeSentenceBg: 'bg-indigo-950/70 border-l-4 border-indigo-400 shadow-sm shadow-indigo-500/10',
          translationText: 'text-slate-400',
          highlightWord: 'text-indigo-300 hover:bg-indigo-500/30',
          badge: 'bg-indigo-900/40 text-indigo-300 border-indigo-700/50'
        };
      case 'light':
      default:
        return {
          wrapper: 'bg-slate-50 text-slate-900',
          card: 'bg-white border-slate-200',
          header: 'bg-white/90 border-slate-200 text-slate-900',
          sentenceBg: 'hover:bg-indigo-50/50',
          activeSentenceBg: 'bg-indigo-50 border-l-4 border-indigo-600 shadow-sm shadow-indigo-100',
          translationText: 'text-slate-500',
          highlightWord: 'text-indigo-600 hover:bg-indigo-100/70',
          badge: 'bg-indigo-50 text-indigo-700 border-indigo-200'
        };
    }
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'sm': return 'text-sm sm:text-base leading-relaxed';
      case 'lg': return 'text-lg sm:text-xl leading-loose';
      case 'xl': return 'text-xl sm:text-2xl leading-loose';
      case 'base':
      default: return 'text-base sm:text-lg leading-relaxed';
    }
  };

  const themeStyle = getThemeClasses();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${themeStyle.wrapper} pb-24 font-serif`}>
      {/* Toast Notification */}
      <AnimatePresence>
        {saveToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-indigo-500/30 font-sans text-xs sm:text-sm font-medium"
          >
            <Sparkles size={18} className="text-yellow-400 fill-yellow-400" />
            <span>{saveToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VIEW 1: CATALOG VIEW */}
      {!selectedStory && (
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-all font-bold text-sm shadow-sm"
            >
              <ArrowLeft size={16} />
              Quay lại Trang Chủ
            </button>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-indigo-500/10 text-indigo-600 border border-indigo-500/20">
                LITERATURE & STORIES STUDIO
              </span>
            </div>
          </div>

          {/* Hero Banner */}
          <div className="relative rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white shadow-2xl overflow-hidden border border-indigo-500/30">
            <div className="relative z-10 max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-indigo-200">
                <BookOpen size={14} className="text-yellow-400" />
                Vừa Thưởng Thức Văn Học • Vừa Nạp Từ Vựng Tự Nhiên
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                Thư Viện Truyện & Tiểu Thuyết Tương Tác
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Đọc song ngữ thông minh, nghe audio giọng đọc tự nhiên (Karaoke highlight), chạm vào từ vựng bất kỳ để xem phiên âm IPA và 1-click lưu trực tiếp vào chu kỳ Spaced Repetition 15' của bạn.
              </p>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-400 via-pink-500 to-indigo-600 pointer-events-none" />
          </div>

          {/* Genre Filters & Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
              {['All', 'Classic', 'Mystery', 'Fantasy', 'Sci-Fi', 'Personal Growth'].map(genre => (
                <button
                  key={genre}
                  onClick={() => setFilterGenre(genre)}
                  className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                    filterGenre === genre
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-300'
                  }`}
                >
                  {genre === 'All' ? 'Tất cả' : genre}
                </button>
              ))}
            </div>

            <div className="relative min-w-[240px]">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Tìm truyện, tác giả..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Stories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStories.map(story => (
              <motion.div
                key={story.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => {
                  stopAudio();
                  setSelectedStory(story);
                }}
                className="group cursor-pointer rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-500/50 transition-all flex flex-col"
              >
                {/* Cover Image */}
                <div className="relative h-48 overflow-hidden bg-slate-800">
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-md text-[10px] font-black uppercase text-amber-300 border border-amber-400/30">
                      {story.genre}
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-indigo-600/80 backdrop-blur-md text-[10px] font-black text-white">
                      CEFR {story.level}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-xs text-indigo-300 font-bold">{story.author}</p>
                    <h3 className="font-black text-base sm:text-lg line-clamp-1">{story.title}</h3>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
                      {story.titleVi}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {story.summaryVi}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-indigo-500" />
                      <span>{story.readTimeMins} phút đọc</span>
                    </div>

                    <div className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                      <span>Đọc ngay</span>
                      <ChevronRight size={14} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: INTERACTIVE READER STUDIO VIEW */}
      {selectedStory && (
        <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
          {/* Reader Sticky Header */}
          <div className={`sticky top-3 z-30 px-4 py-3 rounded-2xl backdrop-blur-xl border shadow-lg flex flex-wrap items-center justify-between gap-3 ${themeStyle.header}`}>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  stopAudio();
                  setSelectedStory(null);
                }}
                className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                title="Quay lại danh mục"
              >
                <ArrowLeft size={18} />
              </button>

              <div className="hidden sm:block">
                <p className="text-[11px] font-bold opacity-70 line-clamp-1">{selectedStory.author}</p>
                <h2 className="text-sm font-black line-clamp-1">{selectedStory.title}</h2>
              </div>
            </div>

            {/* Controls Bar */}
            <div className="flex items-center gap-2">
              {/* Audio Read-along Button */}
              <button
                onClick={togglePlayAll}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
                  isPlayingAll
                    ? 'bg-rose-500 text-white animate-pulse'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
                }`}
              >
                {isPlayingAll ? <Pause size={14} /> : <Play size={14} />}
                <span>{isPlayingAll ? 'Tạm dừng' : 'Đọc toàn bài'}</span>
              </button>

              {/* Speed Control */}
              <button
                onClick={() => setSpeechRate(prev => prev === 1.0 ? 1.2 : prev === 1.2 ? 0.8 : 1.0)}
                className="px-2 py-1.5 rounded-xl text-xs font-black bg-black/5 dark:bg-white/10 hover:bg-black/10 transition-colors"
                title="Tốc độ đọc audio"
              >
                {speechRate}x
              </button>

              {/* Reading Mode Toggle (Parallel vs Immersion) */}
              <button
                onClick={() => setReadingMode(prev => prev === 'parallel' ? 'immersion' : 'parallel')}
                className={`p-2 rounded-xl transition-colors ${
                  readingMode === 'parallel' ? 'bg-amber-500 text-white' : 'bg-black/5 dark:bg-white/10'
                }`}
                title={readingMode === 'parallel' ? 'Đang mở song ngữ' : 'Đang ẩn bản dịch'}
              >
                {readingMode === 'parallel' ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>

              {/* Font Size Selector */}
              <button
                onClick={() => {
                  setFontSize(prev => prev === 'sm' ? 'base' : prev === 'base' ? 'lg' : prev === 'lg' ? 'xl' : 'sm');
                }}
                className="p-2 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-black/10 transition-colors"
                title="Thay đổi cỡ chữ"
              >
                <Type size={16} />
              </button>

              {/* Theme Toggle (Light, Sepia, Dark) */}
              <div className="flex items-center gap-1 bg-black/5 dark:bg-white/10 p-1 rounded-xl">
                <button
                  onClick={() => setTheme('light')}
                  className={`w-5 h-5 rounded-full bg-white border border-slate-300 ${theme === 'light' ? 'ring-2 ring-indigo-500' : ''}`}
                  title="Giao diện sáng"
                />
                <button
                  onClick={() => setTheme('sepia')}
                  className={`w-5 h-5 rounded-full bg-[#f4e4c1] border border-amber-300 ${theme === 'sepia' ? 'ring-2 ring-amber-600' : ''}`}
                  title="Giao diện giấy vàng ấm mắt"
                />
                <button
                  onClick={() => setTheme('dark')}
                  className={`w-5 h-5 rounded-full bg-slate-900 border border-slate-700 ${theme === 'dark' ? 'ring-2 ring-indigo-400' : ''}`}
                  title="Giao diện đêm huyền bí"
                />
              </div>

              {/* Quiz Button */}
              <button
                onClick={() => setShowQuizModal(true)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold text-xs bg-amber-500 hover:bg-amber-600 text-white shadow-sm"
              >
                <Award size={14} />
                <span className="hidden sm:inline">Quiz</span>
              </button>
            </div>
          </div>

          {/* Story Intro Card */}
          <div className={`p-6 rounded-3xl border ${themeStyle.card} space-y-3 font-sans`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black border ${themeStyle.badge}`}>
                {selectedStory.genre} • CEFR {selectedStory.level}
              </span>
              <span className="text-xs opacity-60 flex items-center gap-1">
                <Clock size={12} />
                {selectedStory.readTimeMins} phút đọc
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black">{selectedStory.title}</h1>
            <p className="text-sm font-bold opacity-80">{selectedStory.titleVi}</p>
            <p className="text-xs italic opacity-70 border-l-2 border-amber-500 pl-3">
              "{selectedStory.tagline}"
            </p>
          </div>

          {/* Key Vocabulary Shelf (Interactive preview) */}
          <div className={`p-4 sm:p-5 rounded-3xl border ${themeStyle.card} space-y-3 font-sans`}>
            <div className="flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-black flex items-center gap-2">
                <Sparkles size={16} className="text-amber-500 fill-amber-500" />
                <span>5 Từ Vựng Trọng Tâm Của Chương (Chạm để nghe & Lưu vào SRS)</span>
              </h3>
              <span className="text-[11px] opacity-60">1-Click Save</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {selectedStory.keyVocabulary.map((vocab, vIdx) => {
                const isSaved = savedWordNames.includes(vocab.word.toLowerCase());
                return (
                  <div
                    key={vIdx}
                    className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-start justify-between gap-2 group hover:border-indigo-400 transition-all"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => speakWord(vocab.word)}
                          className="text-xs font-black text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                        >
                          <Volume2 size={12} />
                          {vocab.word}
                        </button>
                        <span className="text-[10px] opacity-60 font-mono">{vocab.ipa}</span>
                      </div>
                      <p className="text-[11px] font-medium opacity-80">{vocab.meaning}</p>
                    </div>

                    <button
                      onClick={() => handleSaveToSrs(vocab)}
                      disabled={isSaved}
                      className={`p-1.5 rounded-xl transition-all ${
                        isSaved
                          ? 'bg-emerald-500 text-white'
                          : 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 hover:bg-indigo-600 hover:text-white'
                      }`}
                      title={isSaved ? "Đã lưu vào SRS" : "Lưu vào Spaced Repetition để ôn tập"}
                    >
                      {isSaved ? <Check size={14} /> : <Bookmark size={14} />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Story Sentences Stream (Karaoke Highlight & Word Inspection) */}
          <div className={`p-6 sm:p-8 rounded-3xl border ${themeStyle.card} space-y-6 shadow-sm`}>
            {selectedStory.sentences.map((sent, index) => {
              const isActive = currentSentenceIndex === index;
              return (
                <div
                  key={sent.id}
                  ref={el => (sentenceRefs.current[sent.id] = el)}
                  className={`p-4 rounded-2xl transition-all duration-300 relative group ${themeStyle.sentenceBg} ${
                    isActive ? themeStyle.activeSentenceBg : ''
                  }`}
                >
                  {/* Play audio button for individual sentence */}
                  <button
                    onClick={() => speakSentence(sent, index, false)}
                    className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-xl bg-black/10 dark:bg-white/10 hover:bg-indigo-600 hover:text-white"
                    title="Nghe câu này"
                  >
                    <Volume2 size={14} />
                  </button>

                  {/* English Sentence with Tap-to-Inspect Words */}
                  <div className={`font-serif tracking-wide ${getFontSizeClass()}`}>
                    {sent.en.split(' ').map((wordToken, wIdx) => {
                      const cleanWord = wordToken.replace(/[^a-zA-Z]/g, '');
                      const isKeyVocab = selectedStory.keyVocabulary.some(
                        v => v.word.toLowerCase() === cleanWord.toLowerCase()
                      );

                      return (
                        <span
                          key={wIdx}
                          onClick={() => handleWordClick(wordToken, sent.en)}
                          className={`cursor-pointer px-0.5 rounded transition-colors inline-block ${
                            isKeyVocab
                              ? `${themeStyle.highlightWord} font-bold underline decoration-amber-400 decoration-2 underline-offset-4`
                              : 'hover:bg-indigo-200/40 dark:hover:bg-indigo-500/30'
                          }`}
                        >
                          {wordToken}{' '}
                        </span>
                      );
                    })}
                  </div>

                  {/* Vietnamese Translation (Toggleable or Visible in Parallel Mode) */}
                  {readingMode === 'parallel' && (
                    <p className={`mt-2 text-xs sm:text-sm font-sans font-medium ${themeStyle.translationText}`}>
                      {sent.vi}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 font-sans">
            <button
              onClick={() => {
                stopAudio();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/10 hover:bg-black/10 font-bold text-xs"
            >
              <RotateCcw size={14} />
              Cuộn lên đầu trang
            </button>

            <button
              onClick={() => setShowQuizModal(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/20"
            >
              <Award size={18} />
              Làm bài kiểm tra đọc hiểu (+30 XP)
            </button>
          </div>
        </div>
      )}

      {/* MODAL 1: WORD INSPECTION POPUP */}
      <AnimatePresence>
        {inspectedWord && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm font-sans">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 text-slate-900 dark:text-white"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
                      {inspectedWord.cleanWord}
                    </h3>
                    <button
                      onClick={() => speakWord(inspectedWord.cleanWord)}
                      className="p-1.5 rounded-full bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 hover:scale-110 transition-transform"
                    >
                      <Volume2 size={16} />
                    </button>
                  </div>
                  <p className="text-xs font-mono text-slate-400">{inspectedWord.ipa || `/${inspectedWord.cleanWord.toLowerCase()}/`}</p>
                </div>

                <button
                  onClick={() => setInspectedWord(null)}
                  className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
                >
                  <XCircle size={20} />
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-md">
                  {inspectedWord.type || 'Vocabulary'}
                </span>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  {inspectedWord.meaning}
                </p>
              </div>

              {inspectedWord.context && (
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-slate-400">Ngữ cảnh trong truyện:</span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 italic border-l-2 border-indigo-400 pl-2.5">
                    "{inspectedWord.context}"
                  </p>
                </div>
              )}

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => {
                    handleSaveToSrs({
                      word: inspectedWord.cleanWord,
                      meaning: inspectedWord.meaning || inspectedWord.cleanWord,
                      ipa: inspectedWord.ipa || `/${inspectedWord.cleanWord.toLowerCase()}/`,
                      type: inspectedWord.type || 'n'
                    });
                    setInspectedWord(null);
                  }}
                  className="flex-1 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 dark:shadow-none"
                >
                  <Bookmark size={16} />
                  ⭐ Thêm vào Sổ Ôn Tập SRS (15' Coach)
                </button>

                <button
                  onClick={() => setInspectedWord(null)}
                  className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 font-bold text-xs"
                >
                  Đóng
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: COMPREHENSION MICRO-QUIZ */}
      <AnimatePresence>
        {showQuizModal && selectedStory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm font-sans overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl space-y-6 text-slate-900 dark:text-white my-8"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-amber-500">Comprehension Micro-Quiz</span>
                  <h3 className="text-xl font-black">{selectedStory.title}</h3>
                </div>

                <button
                  onClick={() => setShowQuizModal(false)}
                  className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
                >
                  <XCircle size={20} />
                </button>
              </div>

              {/* Quiz Questions List */}
              <div className="space-y-6">
                {selectedStory.quiz.map((q, qIdx) => {
                  const selectedOpt = quizAnswers[qIdx];
                  const isCorrect = selectedOpt === q.correctAnswer;

                  return (
                    <div key={qIdx} className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                      <div className="flex items-start gap-2">
                        <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                          {qIdx + 1}
                        </span>
                        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug">
                          {q.question}
                        </h4>
                      </div>

                      <div className="space-y-2 pt-1 pl-8">
                        {q.options.map((opt, optIdx) => {
                          const isOptionSelected = selectedOpt === optIdx;
                          let optClass = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400';

                          if (quizSubmitted) {
                            if (optIdx === q.correctAnswer) {
                              optClass = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold';
                            } else if (isOptionSelected && !isCorrect) {
                              optClass = 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-700 dark:text-rose-300';
                            } else {
                              optClass = 'opacity-50 border-slate-200 dark:border-slate-800';
                            }
                          } else if (isOptionSelected) {
                            optClass = 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-600 text-indigo-700 dark:text-indigo-300 font-bold';
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleSelectQuizAnswer(qIdx, optIdx)}
                              className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between ${optClass}`}
                            >
                              <span>{opt}</span>
                              {quizSubmitted && optIdx === q.correctAnswer && (
                                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                              )}
                              {quizSubmitted && isOptionSelected && !isCorrect && (
                                <XCircle size={16} className="text-rose-600 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div className="mt-3 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200">
                          <span className="font-bold">Giải thích: </span>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Quiz Result & Footer */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-wrap items-center justify-between gap-3">
                {quizSubmitted ? (
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-slate-800 dark:text-white">
                      Kết quả: {quizScore} / {selectedStory.quiz.length} câu đúng
                    </span>
                    {quizScore >= 2 && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black text-xs">
                        +30 XP Thưởng! 🎉
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="text-xs text-slate-400">
                    Trả lời cả 3 câu để nhận +30 XP và kiểm tra độ hiểu bài!
                  </span>
                )}

                <div className="flex items-center gap-2">
                  {quizSubmitted ? (
                    <button
                      onClick={handleResetQuiz}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold"
                    >
                      Làm lại
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmitQuiz}
                      disabled={Object.keys(quizAnswers).length < selectedStory.quiz.length}
                      className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs sm:text-sm shadow-md"
                    >
                      Nộp bài
                    </button>
                  )}
                  <button
                    onClick={() => setShowQuizModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-xs font-bold"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
