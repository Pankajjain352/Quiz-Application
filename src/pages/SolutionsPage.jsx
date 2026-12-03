import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowLeft,
  BookOpen,
  Filter,
  Code2,
} from 'lucide-react';
import { getAttemptById } from '../utils/storage';

export const SolutionsPage = () => {
  const { attemptId } = useParams();
  const attempt = getAttemptById(attemptId);
  const [filter, setFilter] = useState('all'); // 'all' | 'correct' | 'wrong' | 'skipped'

  if (!attempt || !attempt.questionBreakdown) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-4">
        <div className="text-center">
          <h2 className="text-lg font-bold">Solutions data unavailable.</h2>
          <Link to="/dashboard" className="mt-3 inline-block text-xs font-bold text-indigo-400">
            Return to Dashboard →
          </Link>
        </div>
      </div>
    );
  }

  const breakdown = attempt.questionBreakdown;

  const filteredQuestions = breakdown.filter((item) => {
    if (filter === 'correct') return item.status === 'correct';
    if (filter === 'wrong') return item.status === 'wrong';
    if (filter === 'skipped') return item.status === 'skipped';
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900 transition-colors py-10 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        {/* Navigation Top */}
        <Link
          to={`/result/${attempt.id}`}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 light:text-slate-600 light:hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Scorecard Result
        </Link>

        {/* Title Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6 light:border-slate-200">
          <div>
            <span className="inline-block rounded-full bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 text-xs font-bold text-indigo-400">
              Detailed Answer Explanations
            </span>
            <h1 className="mt-2 text-2xl sm:text-3xl font-black text-white light:text-slate-900">
              {attempt.categoryName} Solutions
            </h1>
            <p className="mt-1 text-xs text-slate-400 light:text-slate-600">
              Review correct answer choices, code snippets, and underlying computer science principles.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Filter:</span>
            <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900 p-1 light:border-slate-200 light:bg-white">
              <button
                onClick={() => setFilter('all')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                  filter === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                All ({breakdown.length})
              </button>
              <button
                onClick={() => setFilter('correct')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                  filter === 'correct' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Correct ({attempt.correctCount})
              </button>
              <button
                onClick={() => setFilter('wrong')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                  filter === 'wrong' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Wrong ({attempt.wrongCount})
              </button>
              <button
                onClick={() => setFilter('skipped')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                  filter === 'skipped' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Skipped ({attempt.skippedCount})
              </button>
            </div>
          </div>
        </div>

        {/* Questions Breakdown List */}
        <div className="mt-8 space-y-6">
          {filteredQuestions.map((qItem, idx) => {
            const isCorrect = qItem.status === 'correct';
            const isWrong = qItem.status === 'wrong';
            const isSkipped = qItem.status === 'skipped';

            return (
              <div
                key={idx}
                className={`rounded-3xl border p-6 backdrop-blur-xl transition-all ${
                  isCorrect
                    ? 'border-emerald-500/30 bg-emerald-500/5 light:border-emerald-200 light:bg-emerald-50/50'
                    : isWrong
                    ? 'border-rose-500/30 bg-rose-500/5 light:border-rose-200 light:bg-rose-50/50'
                    : 'border-slate-800 bg-slate-900/80 light:border-slate-200 light:bg-white'
                }`}
              >
                {/* Header info */}
                <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 light:border-slate-200 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 font-bold text-xs text-white">
                      Q{idx + 1}
                    </span>
                    {isCorrect && (
                      <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Correct (+4 Marks)
                      </span>
                    )}
                    {isWrong && (
                      <span className="flex items-center gap-1 rounded-full bg-rose-500/20 px-2.5 py-0.5 text-xs font-bold text-rose-400">
                        <XCircle className="h-3.5 w-3.5" /> Wrong (-1 Penalty)
                      </span>
                    )}
                    {isSkipped && (
                      <span className="flex items-center gap-1 rounded-full bg-slate-700/40 px-2.5 py-0.5 text-xs font-bold text-slate-400">
                        <HelpCircle className="h-3.5 w-3.5" /> Unattempted (0 Marks)
                      </span>
                    )}
                  </div>
                </div>

                {/* Question Prompt */}
                <h3 className="text-sm sm:text-base font-bold text-white light:text-slate-900 leading-snug">
                  {qItem.question}
                </h3>

                {/* Code Snippet if present */}
                {qItem.codeSnippet && (
                  <div className="code-block my-3 text-xs">
                    <pre className="whitespace-pre-wrap font-mono">{qItem.codeSnippet}</pre>
                  </div>
                )}

                {/* Options List */}
                <div className="my-4 space-y-2">
                  {qItem.options.map((optText, optIdx) => {
                    const isUserPick = qItem.selectedIndex === optIdx;
                    const isCorrectOpt = qItem.correctIndex === optIdx;

                    let style = 'border-slate-800 bg-slate-950/60 text-slate-300 light:border-slate-200 light:bg-slate-50 light:text-slate-700';

                    if (isCorrectOpt) {
                      style = 'border-emerald-500 bg-emerald-500/20 text-emerald-300 font-bold shadow-md';
                    } else if (isUserPick && !isCorrectOpt) {
                      style = 'border-rose-500 bg-rose-500/20 text-rose-300 font-bold';
                    }

                    return (
                      <div
                        key={optIdx}
                        className={`flex items-center justify-between rounded-2xl border p-3.5 text-xs font-medium ${style}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-800 text-[11px] font-bold text-slate-300">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{optText}</span>
                        </div>

                        {isCorrectOpt && (
                          <span className="text-[11px] font-extrabold text-emerald-400 uppercase tracking-wider">
                            ✓ Correct Answer
                          </span>
                        )}
                        {isUserPick && !isCorrectOpt && (
                          <span className="text-[11px] font-extrabold text-rose-400 uppercase tracking-wider">
                            ✗ Your Selection
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Step-by-step Technical Explanation Callout */}
                <div className="mt-4 rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-4 text-xs text-indigo-200 light:bg-indigo-50 light:text-indigo-900">
                  <div className="flex items-center gap-1.5 font-bold text-indigo-400 mb-1">
                    <BookOpen className="h-4 w-4" />
                    <span>Technical Explanation & Concept Review:</span>
                  </div>
                  <p className="leading-relaxed text-[11px] sm:text-xs">
                    {qItem.explanation}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
