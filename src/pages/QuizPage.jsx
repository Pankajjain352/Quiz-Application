import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Maximize2,
  Minimize2,
  Menu,
  X,
  Trophy,
  ShieldAlert,
} from 'lucide-react';
import { QUESTION_BANK } from '../data/questions';
import { QUIZ_CATEGORIES, DIFFICULTY_LEVELS } from '../data/categories';
import { prepareExamQuestions } from '../utils/shuffle';
import { QuestionPalette } from '../components/exam/QuestionPalette';
import { SubmitModal } from '../components/exam/SubmitModal';
import { formatTimeMMSS } from '../utils/formatters';
import { calculateTestResults, checkNewlyUnlockedBadges } from '../utils/scoring';
import { useAuth } from '../context/AuthContext';
import { saveAttempt, getUserAttempts } from '../utils/storage';

export const QuizPage = () => {
  const { categoryId, difficulty } = useParams();
  const navigate = useNavigate();
  const { user, updateProfile } = useAuth();

  const category = QUIZ_CATEGORIES.find((c) => c.id === categoryId) || QUIZ_CATEGORIES[0];
  const diffInfo = DIFFICULTY_LEVELS[difficulty] || DIFFICULTY_LEVELS.medium;

  // Initialize questions state
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { questionId: selectedIndex }
  const [visitedQuestions, setVisitedQuestions] = useState(new Set());
  const [markedForReview, setMarkedForReview] = useState(new Set());

  // Timer state
  const initialSeconds = diffInfo.timeLimitMinutes * 60;
  const [timeRemaining, setTimeRemaining] = useState(initialSeconds);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isMobilePaletteOpen, setIsMobilePaletteOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Time tracking
  const startTimeRef = useRef(Date.now());

  // Load questions once on mount
  useEffect(() => {
    const categoryQuestions = QUESTION_BANK[categoryId] || QUESTION_BANK['javascript'];
    const prepared = prepareExamQuestions(categoryQuestions, 20);
    setQuestions(prepared);
    if (prepared.length > 0) {
      setVisitedQuestions(new Set([prepared[0].id]));
    }
  }, [categoryId, difficulty]);

  // Countdown timer effect
  useEffect(() => {
    if (questions.length === 0) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinalSubmission(true); // Auto-submit when time expires
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [questions, userAnswers, markedForReview]);

  // Track visited questions when currentIdx changes
  useEffect(() => {
    if (questions[currentIdx]) {
      setVisitedQuestions((prev) => new Set([...prev, questions[currentIdx].id]));
    }
  }, [currentIdx, questions]);

  const currentQ = questions[currentIdx];

  const handleSelectOption = (optIdx) => {
    if (!currentQ) return;
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optIdx,
    }));
  };

  const handleClearResponse = () => {
    if (!currentQ) return;
    setUserAnswers((prev) => {
      const copy = { ...prev };
      delete copy[currentQ.id];
      return copy;
    });
  };

  const handleToggleMarkForReview = () => {
    if (!currentQ) return;
    setMarkedForReview((prev) => {
      const copy = new Set(prev);
      if (copy.has(currentQ.id)) {
        copy.delete(currentQ.id);
      } else {
        copy.add(currentQ.id);
      }
      return copy;
    });
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleMarkAndNext = () => {
    handleToggleMarkForReview();
    handleNext();
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => console.log(err));
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  const handleFinalSubmission = (isAutoSubmit = false) => {
    const timeSpentSeconds = Math.max(1, Math.floor((Date.now() - startTimeRef.current) / 1000));
    
    // Evaluate score
    const results = calculateTestResults({
      userAnswers,
      questions,
      timeSpentSeconds,
      difficulty: diffInfo.id,
    });

    const attemptId = `att_${Date.now()}`;
    const userId = user ? user.id : 'guest';

    const historyBefore = user ? getUserAttempts(user.id) : [];

    const newUnlockedBadges = user
      ? checkNewlyUnlockedBadges(user, { ...results, difficulty: diffInfo.id, timeSpentSeconds, categoryId: category.id }, historyBefore)
      : [];

    const attemptRecord = {
      id: attemptId,
      userId,
      categoryId: category.id,
      categoryName: category.name,
      difficulty: diffInfo.id,
      score: results.score,
      maxPossibleScore: results.maxPossibleScore,
      totalQuestions: results.totalQuestions,
      correctCount: results.correctCount,
      wrongCount: results.wrongCount,
      skippedCount: results.skippedCount,
      accuracy: results.accuracy,
      grade: results.grade,
      xpEarned: results.xpEarned,
      timeSpentSeconds,
      timestamp: new Date().toISOString(),
      questionBreakdown: results.questionBreakdown,
      newUnlockedBadges,
    };

    saveAttempt(attemptRecord);

    // Update user profile with XP and new badges if logged in
    if (user) {
      const updatedUnlocked = Array.from(new Set([...(user.unlockedBadges || []), ...newUnlockedBadges]));
      updateProfile({
        totalXp: (user.totalXp || 0) + results.xpEarned,
        unlockedBadges: updatedUnlocked,
      });
    }

    // Exit fullscreen if enabled
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    navigate(`/result/${attemptId}`, { replace: true });
  };

  if (questions.length === 0 || !currentQ) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent mx-auto mb-3"></div>
          <p className="text-xs font-bold text-slate-400">Loading Exam Question Paper...</p>
        </div>
      </div>
    );
  }

  const isLowTime = timeRemaining <= 180; // Warning when under 3 minutes
  const isAnsweredCurrent = userAnswers[currentQ.id] !== undefined && userAnswers[currentQ.id] !== null;
  const isMarkedCurrent = markedForReview.has(currentQ.id);

  return (
    <div className="flex h-screen w-full flex-col bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900 overflow-hidden select-none">
      
      {/* Exam Header Bar */}
      <header className="flex h-16 w-full items-center justify-between border-b border-slate-800 bg-slate-900 px-4 sm:px-6 light:border-slate-200 light:bg-white z-20">
        
        {/* Exam Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow">
            <Trophy className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-extrabold text-white light:text-slate-900 truncate max-w-[200px] sm:max-w-xs">
              {category.name} ({diffInfo.name})
            </h1>
            <span className="text-[10px] font-semibold text-indigo-400">
              Q {currentIdx + 1} of {questions.length}
            </span>
          </div>
        </div>

        {/* Timer Box */}
        <div className="flex items-center gap-3">
          
          <div
            className={`flex items-center gap-2 rounded-xl border px-3.5 py-1.5 transition-all ${
              isLowTime
                ? 'border-rose-500/50 bg-rose-500/10 text-rose-400 animate-pulse timer-warning'
                : 'border-slate-800 bg-slate-950 text-slate-200 light:border-slate-200 light:bg-slate-100 light:text-slate-800'
            }`}
          >
            <Clock className={`h-4 w-4 ${isLowTime ? 'text-rose-400' : 'text-indigo-400'}`} />
            <span className="font-mono text-sm sm:text-base font-bold tracking-wider">
              {formatTimeMMSS(timeRemaining)}
            </span>
          </div>

          {/* Fullscreen button */}
          <button
            onClick={toggleFullscreen}
            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-950 text-slate-400 hover:text-white light:border-slate-200 light:bg-slate-100 light:text-slate-700"
            title="Toggle Fullscreen Mode"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          {/* Submit Test Trigger Button */}
          <button
            onClick={() => setIsSubmitModalOpen(true)}
            className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2 text-xs font-extrabold text-white shadow-lg shadow-emerald-600/30 hover:from-emerald-500 hover:to-teal-500 transition-all"
          >
            Submit Test
          </button>

          {/* Mobile Drawer Toggle */}
          <button
            onClick={() => setIsMobilePaletteOpen(true)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-950 text-slate-300"
          >
            <Menu className="h-5 w-5" />
          </button>

        </div>
      </header>

      {/* Main Body Grid */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Question Area (Left / Center) */}
        <main className="flex-1 flex flex-col justify-between overflow-y-auto p-4 sm:p-6 lg:p-8">
          
          <div className="mx-auto w-full max-w-4xl space-y-6">
            
            {/* Question Top Info Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3 light:border-slate-200">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white shadow">
                  Q{currentIdx + 1}
                </span>
                <span className="text-xs font-bold text-slate-400 light:text-slate-600 uppercase tracking-wider">
                  Multiple Choice Question
                </span>
              </div>

              {/* Marks Indicator (+4, -1) */}
              <div className="flex items-center gap-2 text-[11px] font-semibold">
                <span className="rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-emerald-400">
                  Correct: +4
                </span>
                <span className="rounded-md bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 text-rose-400">
                  Wrong: -1
                </span>
              </div>
            </div>

            {/* Question Text */}
            <div className="space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-white light:text-slate-900 leading-snug">
                {currentQ.question}
              </h2>

              {/* Code Snippet Display if Present */}
              {currentQ.codeSnippet && (
                <div className="code-block text-xs sm:text-sm">
                  <pre className="whitespace-pre-wrap font-mono">{currentQ.codeSnippet}</pre>
                </div>
              )}
            </div>

            {/* Options List */}
            <div className="space-y-3 pt-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Select Option:
              </p>
              
              <div className="grid grid-cols-1 gap-3">
                {currentQ.options.map((opt, optIdx) => {
                  const isSelected = userAnswers[currentQ.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectOption(optIdx)}
                      className={`flex items-center gap-4 w-full rounded-2xl border p-4 text-left text-xs sm:text-sm font-medium transition-all ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-600/15 text-white shadow-lg shadow-indigo-500/10 light:border-indigo-600 light:bg-indigo-50 light:text-slate-900'
                          : 'border-slate-800/80 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80 light:border-slate-200 light:bg-white light:text-slate-700 light:hover:bg-slate-50'
                      }`}
                    >
                      {/* Custom Option Radio Indicator */}
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow'
                            : 'bg-slate-800 text-slate-400 light:bg-slate-100 light:text-slate-600'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </span>

                      <span className="flex-1 leading-relaxed">{opt}</span>

                      {isSelected && (
                        <CheckCircle2 className="h-5 w-5 text-indigo-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Action Bottom Bar */}
          <footer className="mt-8 border-t border-slate-800 pt-4 light:border-slate-200">
            <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
              
              {/* Left Controls (Clear, Mark Review) */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleClearResponse}
                  disabled={!isAnsweredCurrent}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-40 light:border-slate-200 light:bg-white light:text-slate-600"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear Response
                </button>

                <button
                  onClick={handleToggleMarkForReview}
                  className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                    isMarkedCurrent
                      ? 'border-purple-500 bg-purple-600 text-white shadow'
                      : 'border-slate-800 bg-slate-900 text-purple-400 hover:bg-slate-800 light:border-slate-200 light:bg-white'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  {isMarkedCurrent ? 'Marked for Review' : 'Mark for Review'}
                </button>
              </div>

              {/* Right Controls (Prev, Next, Mark & Next) */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevious}
                  disabled={currentIdx === 0}
                  className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-40 light:border-slate-200 light:bg-white light:text-slate-700"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                <button
                  onClick={handleMarkAndNext}
                  className="hidden sm:flex items-center gap-1 rounded-xl border border-purple-500/30 bg-purple-500/10 px-3.5 py-2 text-xs font-bold text-purple-300 hover:bg-purple-500/20"
                >
                  Mark & Next
                </button>

                <button
                  onClick={handleNext}
                  disabled={currentIdx === questions.length - 1}
                  className="flex items-center gap-1 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-indigo-500 disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          </footer>

        </main>

        {/* Desktop Sidebar Question Palette */}
        <aside className="hidden md:block w-80 h-full shrink-0">
          <QuestionPalette
            questions={questions}
            currentQuestionIndex={currentIdx}
            onSelectQuestion={setCurrentIdx}
            userAnswers={userAnswers}
            visitedQuestions={visitedQuestions}
            markedForReview={markedForReview}
          />
        </aside>

      </div>

      {/* Mobile Question Palette Drawer */}
      {isMobilePaletteOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden bg-black/80 backdrop-blur-sm">
          <div className="ml-auto h-full w-4/5 max-w-xs bg-slate-900 shadow-2xl">
            <QuestionPalette
              questions={questions}
              currentQuestionIndex={currentIdx}
              onSelectQuestion={setCurrentIdx}
              userAnswers={userAnswers}
              visitedQuestions={visitedQuestions}
              markedForReview={markedForReview}
              onCloseMobile={() => setIsMobilePaletteOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Submission Confirmation Modal */}
      <SubmitModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        onConfirmSubmit={() => {
          setIsSubmitModalOpen(false);
          handleFinalSubmission(false);
        }}
        questions={questions}
        userAnswers={userAnswers}
        markedForReview={markedForReview}
      />

    </div>
  );
};
