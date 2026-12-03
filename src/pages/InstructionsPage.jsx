import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ShieldAlert,
  Clock,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Bookmark,
  Play,
  ArrowLeft,
  BookOpen,
} from 'lucide-react';
import { QUIZ_CATEGORIES, DIFFICULTY_LEVELS } from '../data/categories';
import { MARKING_SCHEME } from '../utils/scoring';

export const InstructionsPage = () => {
  const { categoryId, difficulty } = useParams();
  const navigate = useNavigate();

  const [agreed, setAgreed] = useState(false);

  const category = QUIZ_CATEGORIES.find((c) => c.id === categoryId) || QUIZ_CATEGORIES[0];
  const diffInfo = DIFFICULTY_LEVELS[difficulty] || DIFFICULTY_LEVELS.medium;

  const handleStartExam = () => {
    if (!agreed) return;
    navigate(`/quiz/${category.id}/${diffInfo.id}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900 transition-colors py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        {/* Back Link */}
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 light:text-slate-600 light:hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        {/* Main Instruction Card */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl light:border-slate-200 light:bg-white">
          
          {/* Header */}
          <div className="border-b border-slate-800 pb-6 light:border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 text-xs font-bold text-indigo-400">
                  Competitive Exam Instructions
                </span>
                <h1 className="mt-2 text-2xl sm:text-3xl font-black text-white light:text-slate-900">
                  {category.name} ({diffInfo.name} Level)
                </h1>
                <p className="mt-1 text-xs text-slate-400 light:text-slate-600">
                  Standardized Online Technical Assessment Protocol
                </p>
              </div>

              {/* Quick Specs */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-300 light:border-slate-200 light:bg-slate-50 light:text-slate-700">
                  <Clock className="h-4 w-4 text-indigo-400" />
                  <span>{diffInfo.timeLimitMinutes} Mins</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-300 light:border-slate-200 light:bg-slate-50 light:text-slate-700">
                  <BookOpen className="h-4 w-4 text-purple-400" />
                  <span>20 Questions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 1: Scoring Rules */}
          <div className="mt-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400 mb-3">
              1. General & Scoring Rules
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-center">
                <p className="text-xs font-bold text-emerald-400 uppercase">Correct Answer</p>
                <p className="text-2xl font-black text-emerald-400 mt-1">+{MARKING_SCHEME.CORRECT} Marks</p>
                <p className="text-[10px] text-emerald-300/80 mt-1">Awarded per correct selection</p>
              </div>
              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-center">
                <p className="text-xs font-bold text-rose-400 uppercase">Incorrect Answer</p>
                <p className="text-2xl font-black text-rose-400 mt-1">{MARKING_SCHEME.WRONG} Mark</p>
                <p className="text-[10px] text-rose-300/80 mt-1">Negative penalty per wrong option</p>
              </div>
              <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-4 text-center light:bg-slate-100 light:border-slate-300">
                <p className="text-xs font-bold text-slate-400 uppercase">Unattempted</p>
                <p className="text-2xl font-black text-slate-300 light:text-slate-700 mt-1">{MARKING_SCHEME.UNATTEMPTED} Marks</p>
                <p className="text-[10px] text-slate-400 mt-1">No penalty for skipped questions</p>
              </div>
            </div>
          </div>

          {/* Section 2: Question Palette Color Guide */}
          <div className="mt-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400 mb-3">
              2. Question Palette Legend
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3 light:border-slate-200 light:bg-slate-50">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-700 text-white font-bold text-xs">1</span>
                <div>
                  <p className="font-bold text-white light:text-slate-900">Not Visited (Gray)</p>
                  <p className="text-[11px] text-slate-400">You have not opened or viewed this question yet.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3 light:border-slate-200 light:bg-slate-50">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-600 text-white font-bold text-xs">2</span>
                <div>
                  <p className="font-bold text-rose-400">Visited but Not Answered (Red)</p>
                  <p className="text-[11px] text-slate-400">You viewed the question but left options unselected.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3 light:border-slate-200 light:bg-slate-50">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-xs">3</span>
                <div>
                  <p className="font-bold text-emerald-400">Answered (Green)</p>
                  <p className="text-[11px] text-slate-400">You selected an answer option for evaluation.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3 light:border-slate-200 light:bg-slate-50">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-600 text-white font-bold text-xs">4</span>
                <div>
                  <p className="font-bold text-purple-400">Marked for Review (Purple)</p>
                  <p className="text-[11px] text-slate-400">Flagged question to review before final submission.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Navigation & Controls */}
          <div className="mt-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400 mb-2">
              3. Timer & Auto-Submit Rules
            </h3>
            <ul className="space-y-2 text-xs text-slate-300 light:text-slate-700 list-disc list-inside leading-relaxed">
              <li>The exam countdown clock will start as soon as you click <strong>"I am Ready - Start Test"</strong>.</li>
              <li>When the timer reaches <strong>00:00</strong>, the test will be <strong>AUTO-SUBMITTED automatically</strong> with all your saved answers.</li>
              <li>You can click <strong>Clear Response</strong> to deselect an option at any time during the test.</li>
              <li>Questions and option choices are randomized for competitive integrity.</li>
            </ul>
          </div>

          {/* Checkbox Agreement */}
          <div className="mt-8 border-t border-slate-800 pt-6 light:border-slate-200">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-xs font-medium text-slate-300 light:text-slate-700 group-hover:text-white">
                I have read, understood, and agree to abide by all the competitive test rules, negative marking conditions (+4 / -1), and timer instructions above.
              </span>
            </label>

            <button
              onClick={handleStartExam}
              disabled={!agreed}
              className={`mt-6 w-full flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold text-white shadow-xl transition-all ${
                agreed
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 hover:scale-[1.01]'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Play className="h-4 w-4 fill-current" />
              I am Ready — Launch Competitive Exam
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
