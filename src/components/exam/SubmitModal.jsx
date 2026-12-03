import React from 'react';
import { AlertTriangle, CheckCircle2, Bookmark, HelpCircle, X } from 'lucide-react';

export const SubmitModal = ({
  isOpen,
  onClose,
  onConfirmSubmit,
  questions,
  userAnswers,
  markedForReview,
}) => {
  if (!isOpen) return null;

  let answeredCount = 0;
  let markedCount = 0;
  let unattemptedCount = 0;

  questions.forEach((q) => {
    const isAnswered = userAnswers[q.id] !== undefined && userAnswers[q.id] !== null;
    const isMarked = markedForReview.has(q.id);

    if (isAnswered) answeredCount++;
    else unattemptedCount++;

    if (isMarked) markedCount++;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl light:border-slate-200 light:bg-white">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 light:border-slate-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-400" />
            <h3 className="text-base font-bold text-white light:text-slate-900">
              Submit Test Confirmation
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white light:hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-xs text-slate-300 light:text-slate-600 leading-relaxed">
          Are you sure you want to finish and submit your test? You will not be able to change your answers after submission.
        </p>

        {/* Summary Breakdown Grid */}
        <div className="my-5 grid grid-cols-3 gap-3">
          <div className="flex flex-col items-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3 text-center">
            <CheckCircle2 className="h-5 w-5 text-emerald-400 mb-1" />
            <span className="text-xl font-extrabold text-emerald-400">{answeredCount}</span>
            <span className="text-[11px] font-medium text-emerald-300/80">Answered</span>
          </div>

          <div className="flex flex-col items-center rounded-xl bg-purple-500/10 border border-purple-500/20 p-3 text-center">
            <Bookmark className="h-5 w-5 text-purple-400 mb-1" />
            <span className="text-xl font-extrabold text-purple-400">{markedCount}</span>
            <span className="text-[11px] font-medium text-purple-300/80">Marked Review</span>
          </div>

          <div className="flex flex-col items-center rounded-xl bg-rose-500/10 border border-rose-500/20 p-3 text-center">
            <HelpCircle className="h-5 w-5 text-rose-400 mb-1" />
            <span className="text-xl font-extrabold text-rose-400">{unattemptedCount}</span>
            <span className="text-[11px] font-medium text-rose-300/80">Unattempted</span>
          </div>
        </div>

        <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 p-3 text-xs text-amber-300 light:text-amber-700 mb-5">
          <strong>Marking Scheme Reminder:</strong> Correct: <strong>+4</strong> | Wrong: <strong>-1</strong> | Unattempted: <strong>0</strong>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-slate-700 bg-slate-800 py-2.5 text-xs font-bold text-slate-300 hover:bg-slate-700 light:border-slate-300 light:bg-slate-100 light:text-slate-700"
          >
            Return to Exam
          </button>
          <button
            onClick={onConfirmSubmit}
            className="flex-1 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-600/30 hover:from-emerald-500 hover:to-teal-500 transition-all"
          >
            Confirm & Submit
          </button>
        </div>

      </div>
    </div>
  );
};
