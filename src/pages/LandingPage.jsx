import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trophy,
  Zap,
  ShieldCheck,
  Flame,
  BarChart3,
  Award,
  ChevronRight,
  Code2,
  Atom,
  Layout,
  Palette,
  Binary,
  Coffee,
  Cpu,
  Terminal,
  Database,
  Server,
  Network,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';
import { QUIZ_CATEGORIES } from '../data/categories';
import { useAuth } from '../context/AuthContext';

const ICON_MAP = {
  Code2,
  Atom,
  Layout,
  Palette,
  Binary,
  Coffee,
  Cpu,
  Terminal,
  Database,
  Server,
  Network,
};

export const LandingPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('javascript');

  const selectedCatObj = QUIZ_CATEGORIES.find((c) => c.id === activeTab) || QUIZ_CATEGORIES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900 transition-colors">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 border-b border-slate-800/80 light:border-slate-200">
        
        {/* Glow Background Gradient Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-purple-600/15 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-400 mb-6 backdrop-blur-md">
            <Trophy className="h-4 w-4" />
            <span>Professional Technical Assessment Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white light:text-slate-900 max-w-4xl mx-auto leading-tight sm:leading-none">
            Master Competitive Technical Exams & <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Code Interviews</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-400 light:text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Engineered like GATE, NTA, and TCS iON competitive portals. Test your computer science fundamentals across 11 core categories with timed exams, negative marking, detailed solutions, and performance analytics.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            {user ? (
              <Link
                to="/dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-600/30 hover:from-indigo-500 hover:to-purple-500 transition-all hover:scale-105"
              >
                Go to Candidate Dashboard
                <ChevronRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-600/30 hover:from-indigo-500 hover:to-purple-500 transition-all hover:scale-105"
                >
                  Start Competitive Test
                  <ChevronRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-7 py-3.5 text-sm font-bold text-slate-200 hover:bg-slate-800 hover:border-slate-600 transition-all light:border-slate-300 light:bg-white light:text-slate-800"
                >
                  Try Demo Account
                </Link>
              </>
            )}
          </div>

          {/* Live Stats Banner */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 backdrop-blur-md light:border-slate-200 light:bg-white">
              <p className="text-2xl font-extrabold text-indigo-400">11 Topics</p>
              <p className="text-xs text-slate-400 light:text-slate-500 font-medium">JS, React, DSA, OS & DBMS</p>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 backdrop-blur-md light:border-slate-200 light:bg-white">
              <p className="text-2xl font-extrabold text-purple-400">220+ MCQs</p>
              <p className="text-xs text-slate-400 light:text-slate-500 font-medium">Developer Level Code Snippets</p>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 backdrop-blur-md light:border-slate-200 light:bg-white">
              <p className="text-2xl font-extrabold text-emerald-400">+4 / -1 Scheme</p>
              <p className="text-xs text-slate-400 light:text-slate-500 font-medium">Realistic Negative Marking</p>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 backdrop-blur-md light:border-slate-200 light:bg-white">
              <p className="text-2xl font-extrabold text-amber-400">XP & Leaderboard</p>
              <p className="text-xs text-slate-400 light:text-slate-500 font-medium">Badges, Streaks & Ranks</p>
            </div>
          </div>

        </div>
      </section>

      {/* 11 Quiz Categories Grid */}
      <section className="py-16 md:py-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white light:text-slate-900">
            Available Assessment Domains
          </h2>
          <p className="mt-2 text-sm text-slate-400 light:text-slate-600">
            Choose from 11 specialized software engineering categories equipped with realistic code MCQ challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {QUIZ_CATEGORIES.map((cat) => {
            const IconComp = ICON_MAP[cat.iconName] || Code2;
            return (
              <div
                key={cat.id}
                className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 light:border-slate-200 light:bg-white"
              >
                <div className={`absolute top-0 right-0 h-24 w-24 bg-gradient-to-bl ${cat.gradient} rounded-bl-full pointer-events-none opacity-50 transition-opacity group-hover:opacity-100`}></div>
                
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-950 shadow-inner light:border-slate-200 light:bg-slate-50"
                    style={{ color: cat.accentColor }}
                  >
                    <IconComp className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white light:text-slate-900 group-hover:text-indigo-400 transition-colors">
                      {cat.name}
                    </h3>
                    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${cat.badgeColor}`}>
                      {cat.totalQuestions} Questions
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 light:text-slate-600 line-clamp-2 leading-relaxed mb-4">
                  {cat.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cat.topics.map((t, idx) => (
                    <span
                      key={idx}
                      className="rounded-md bg-slate-800/70 px-2 py-0.5 text-[10px] font-medium text-slate-300 light:bg-slate-100 light:text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <Link
                  to={user ? `/instructions/${cat.id}/medium` : `/login`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800 py-2.5 text-xs font-semibold text-white group-hover:bg-indigo-600 transition-colors light:bg-slate-100 light:text-slate-800 light:group-hover:text-white"
                >
                  Attempt Test
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Standard Exam Rules Feature Highlight */}
      <section className="py-16 bg-slate-900/60 border-y border-slate-800/80 light:bg-slate-100 light:border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white light:text-slate-900">
              Exam Rules & Scoring Architecture
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-400 light:text-slate-600">
              Designed to simulate standardized competitive exams like GATE CS and NTA online testing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 light:border-slate-200 light:bg-white shadow-lg">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 mb-4 border border-emerald-500/20">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white light:text-slate-900">Correct Answer (+4 Marks)</h3>
              <p className="mt-2 text-xs text-slate-400 light:text-slate-600 leading-relaxed">
                Each correctly answered multiple choice question awards +4 positive marks toward your overall total score.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 light:border-slate-200 light:bg-white shadow-lg">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 mb-4 border border-rose-500/20">
                <HelpCircle className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white light:text-slate-900">Negative Marking (-1 Mark)</h3>
              <p className="mt-2 text-xs text-slate-400 light:text-slate-600 leading-relaxed">
                Incorrect attempts deduct -1 mark penalty. Unattempted questions carry zero penalty, penalizing blind guesses!
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 light:border-slate-200 light:bg-white shadow-lg">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 mb-4 border border-indigo-500/20">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white light:text-slate-900">Recharts Analytics & Solutions</h3>
              <p className="mt-2 text-xs text-slate-400 light:text-slate-600 leading-relaxed">
                Get full diagnostic graphs, percentile rank estimators, and step-by-step code solutions for every question.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer Banner */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900">
            Ready to Test Your Engineering Skills?
          </h2>
          <p className="mt-4 text-sm text-slate-400 light:text-slate-600">
            Join candidates tracking their accuracy, climbing global leaderboards, and unlocking developer achievements.
          </p>
          <div className="mt-8">
            <Link
              to={user ? '/dashboard' : '/register'}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-600/30 hover:from-indigo-500 hover:to-purple-500 transition-all hover:scale-105"
            >
              Get Started Now
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
