import React from 'react';
import { Check, Bookmark, AlertCircle } from 'lucide-react';

export const QuestionPalette = ({
  questions,
  currentQuestionIndex,
  onSelectQuestion,
  userAnswers,
  visitedQuestions,
  markedForReview,
  onCloseMobile,
}) => {
  // Counts
  let answeredCount = 0;
  let notAnsweredCount = 0;
  let markedCount = 0;
  let answeredAndMarkedCount = 0;
  let notVisitedCount = 0;

  questions.forEach((q, idx) => {
    const isAnswered = userAnswers[q.id] !== undefined && userAnswers[q.id] !== null;
    const isVisited = visitedQuestions.has(q.id);
    const isMarked = markedForReview.has(q.id);

    if (isAnswered && isMarked) answeredAndMarkedCount++;
    else if (isMarked) markedCount++;
    else if (isAnswered) answeredCount++;
    else if (isVisited) notAnsweredCount++;
    else notVisitedCount++;
  });

  return (
    <div className="flex h-full flex-col bg-slate-900 border-l border-slate-800 p-4 light:bg-white light:border-slate-200">
      
      {/* Title Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 light:border-slate-200">
        <h3 className="text-sm font-bold text-white light:text-slate-900 flex items-center gap-2">
          Question Palette
        </h3>
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md"
          >
            Close
          </button>
        )}
      </div>

      {/* Palette Legend */}
      <div className="my-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-950/60 p-3 text-xs light:bg-slate-50 border border-slate-800/80 light:border-slate-200">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-600 text-[11px] font-bold text-white shadow">
            {answeredCount}
          </span>
          <span className="text-[11px] text-slate-300 light:text-slate-700">Answered</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-rose-600 text-[11px] font-bold text-white shadow">
            {notAnsweredCount}
          </span>
          <span className="text-[11px] text-slate-300 light:text-slate-700">Not Answered</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-purple-600 text-[11px] font-bold text-white shadow">
            {markedCount}
          </span>
          <span className="text-[11px] text-slate-300 light:text-slate-700">Marked Review</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="relative flex h-6 w-6 items-center justify-center rounded-md bg-purple-700 text-[11px] font-bold text-white shadow">
            {answeredAndMarkedCount}
            <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-emerald-400 border border-purple-900"></span>
          </span>
          <span className="text-[11px] text-slate-300 light:text-slate-700">Ans & Marked</span>
        </div>

        <div className="col-span-2 flex items-center gap-2 pt-1 border-t border-slate-800/60 light:border-slate-200">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-700 text-[11px] font-bold text-slate-300 light:bg-slate-200 light:text-slate-700">
            {notVisitedCount}
          </span>
          <span className="text-[11px] text-slate-300 light:text-slate-700">Not Visited</span>
        </div>
      </div>

      {/* Question Grid Buttons */}
      <div className="flex-1 overflow-y-auto pr-1">
        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Select Question:
        </p>
        <div className="grid grid-cols-5 gap-2">
          {questions.map((q, idx) => {
            const isCurrent = idx === currentQuestionIndex;
            const isAnswered = userAnswers[q.id] !== undefined && userAnswers[q.id] !== null;
            const isVisited = visitedQuestions.has(q.id);
            const isMarked = markedForReview.has(q.id);

            let btnStyle = 'bg-slate-800 text-slate-300 hover:bg-slate-700 light:bg-slate-100 light:text-slate-700'; // Default Not Visited

            if (isAnswered && isMarked) {
              btnStyle = 'bg-purple-700 text-white shadow-md shadow-purple-900/40 relative';
            } else if (isMarked) {
              btnStyle = 'bg-purple-600 text-white shadow-md shadow-purple-900/40';
            } else if (isAnswered) {
              btnStyle = 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40';
            } else if (isVisited) {
              btnStyle = 'bg-rose-600 text-white shadow-md shadow-rose-900/40';
            }

            return (
              <button
                key={q.id}
                onClick={() => {
                  onSelectQuestion(idx);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`relative flex h-10 w-full items-center justify-center rounded-lg text-xs font-bold transition-all ${btnStyle} ${
                  isCurrent ? 'ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900 light:ring-offset-white scale-105 z-10' : ''
                }`}
              >
                {idx + 1}
                {isAnswered && isMarked && (
                  <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-emerald-400 border border-slate-900"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
