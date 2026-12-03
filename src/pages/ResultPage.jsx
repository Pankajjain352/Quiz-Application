import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import {
  Trophy,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
  Target,
  Zap,
  Award,
  BookOpen,
  RotateCcw,
  ArrowRight,
  TrendingUp,
  Percent,
} from 'lucide-react';
import { getAttemptById } from '../utils/storage';
import { BADGES } from '../data/badges';
import { formatDate } from '../utils/formatters';

export const ResultPage = () => {
  const { attemptId } = useParams();
  const navigate = useNavigate();

  const attempt = getAttemptById(attemptId);

  useEffect(() => {
    if (attempt && (attempt.accuracy >= 75 || attempt.grade === 'S' || attempt.grade === 'A')) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [attempt]);

  if (!attempt) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-4">
        <div className="text-center">
          <Trophy className="h-12 w-12 text-slate-600 mx-auto mb-3" />
          <h2 className="text-lg font-bold">Attempt record not found.</h2>
          <Link to="/dashboard" className="mt-3 inline-block text-xs font-bold text-indigo-400">
            Return to Dashboard →
          </Link>
        </div>
      </div>
    );
  }

  // Performance Pie/Donut Chart Data
  const chartData = [
    { name: 'Correct (+4)', value: attempt.correctCount, color: '#10b981' },
    { name: 'Wrong (-1)', value: attempt.wrongCount, color: '#ef4444' },
    { name: 'Unattempted (0)', value: attempt.skippedCount, color: '#64748b' },
  ];

  // Performance Bar Comparison Data
  const barData = [
    { name: 'Your Score', score: Math.max(0, attempt.score), fill: '#6366f1' },
    { name: 'Max Score', score: attempt.maxPossibleScore, fill: '#3b82f6' },
  ];

  const newlyUnlockedBadgeObjs = BADGES.filter((b) =>
    (attempt.newUnlockedBadges || []).includes(b.id)
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900 transition-colors py-10 pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        
        {/* Top Header Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 p-6 sm:p-8 shadow-2xl backdrop-blur-xl light:border-slate-200 light:from-indigo-50 light:via-white light:to-purple-50">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            
            <div>
              <span className="inline-block rounded-full bg-indigo-500/20 border border-indigo-500/30 px-3 py-1 text-xs font-bold text-indigo-400">
                Official Exam Result & Performance Card
              </span>
              <h1 className="mt-2 text-2xl sm:text-3xl font-black text-white light:text-slate-900">
                {attempt.categoryName} Assessment Result
              </h1>
              <p className="mt-1 text-xs text-slate-400 light:text-slate-600">
                Attempted on {formatDate(attempt.timestamp)} • Level: {attempt.difficulty?.toUpperCase()}
              </p>
            </div>

            {/* Total Score & Grade */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-indigo-500/30 bg-slate-900/90 px-6 py-4 light:bg-white shadow-xl">
                <span className="text-3xl sm:text-4xl font-black text-indigo-400">
                  {attempt.score} <span className="text-sm text-slate-500 font-medium">/ {attempt.maxPossibleScore}</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                  Total Score
                </span>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/10 px-5 py-4 min-w-[80px]">
                <span className="text-3xl font-black text-purple-400">{attempt.grade}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300/80">
                  Grade
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Newly Unlocked Badges Banner */}
        {newlyUnlockedBadgeObjs.length > 0 && (
          <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 backdrop-blur-xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-2 text-amber-400 mb-2">
              <Award className="h-5 w-5 animate-bounce" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider">
                Badge Unlocked!
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {newlyUnlockedBadgeObjs.map((badge) => (
                <div
                  key={badge.id}
                  className="flex items-center gap-2.5 rounded-xl border border-amber-500/30 bg-slate-900/90 px-3.5 py-2 light:bg-white shadow"
                >
                  <Trophy className="h-4 w-4 text-amber-400" />
                  <div>
                    <p className="text-xs font-bold text-white light:text-slate-900">{badge.name}</p>
                    <p className="text-[10px] text-amber-300">{badge.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5 Core Required Metrics Breakdown */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
          
          {/* 1. Total Score */}
          <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-4 text-center">
            <div className="flex items-center justify-center gap-1.5 text-indigo-400 mb-1">
              <Trophy className="h-4 w-4" />
              <span className="text-xs font-bold uppercase">Total Score</span>
            </div>
            <span className="text-2xl font-black text-indigo-400">{attempt.score}</span>
            <p className="text-[10px] text-indigo-300/70 font-semibold mt-0.5">Out of {attempt.maxPossibleScore}</p>
          </div>

          {/* 2. Correct Answers */}
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-center">
            <div className="flex items-center justify-center gap-1.5 text-emerald-400 mb-1">
              <CheckCircle2 className="h-4 w-4" />
              <span className="text-xs font-bold uppercase">Correct</span>
            </div>
            <span className="text-2xl font-black text-emerald-400">{attempt.correctCount}</span>
            <p className="text-[10px] text-emerald-300/70 font-semibold mt-0.5">+{attempt.correctCount * 4} Marks</p>
          </div>

          {/* 3. Wrong Answers */}
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-center">
            <div className="flex items-center justify-center gap-1.5 text-rose-400 mb-1">
              <XCircle className="h-4 w-4" />
              <span className="text-xs font-bold uppercase">Wrong</span>
            </div>
            <span className="text-2xl font-black text-rose-400">{attempt.wrongCount}</span>
            <p className="text-[10px] text-rose-300/70 font-semibold mt-0.5">-{attempt.wrongCount * 1} Penalty</p>
          </div>

          {/* 4. Unattempted Questions */}
          <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-4 text-center light:bg-slate-100 light:border-slate-300">
            <div className="flex items-center justify-center gap-1.5 text-slate-400 mb-1">
              <HelpCircle className="h-4 w-4" />
              <span className="text-xs font-bold uppercase">Unattempted</span>
            </div>
            <span className="text-2xl font-black text-slate-300 light:text-slate-700">{attempt.skippedCount}</span>
            <p className="text-[10px] text-slate-400 font-semibold mt-0.5">0 Penalty</p>
          </div>

          {/* 5. Percentage */}
          <div className="rounded-2xl border border-purple-500/20 bg-purple-500/10 p-4 text-center col-span-2 sm:col-span-1">
            <div className="flex items-center justify-center gap-1.5 text-purple-400 mb-1">
              <Percent className="h-4 w-4" />
              <span className="text-xs font-bold uppercase">Percentage</span>
            </div>
            <span className="text-2xl font-black text-purple-400">{attempt.percentage}%</span>
            <p className="text-[10px] text-purple-300/70 font-semibold mt-0.5">Accuracy: {attempt.accuracy}%</p>
          </div>

        </div>

        {/* Performance Graphs (Recharts Donut & Bar Charts) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Performance Donut Graph */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl light:border-slate-200 light:bg-white flex flex-col items-center">
            <h3 className="text-sm font-bold text-white light:text-slate-900 mb-2 self-start">
              Performance Breakdown Chart
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '0.75rem',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Graph Legend */}
            <div className="flex items-center gap-4 text-xs font-semibold mt-2">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <span className="h-3 w-3 rounded-full bg-emerald-500"></span>
                <span>Correct ({attempt.correctCount})</span>
              </div>
              <div className="flex items-center gap-1.5 text-rose-400">
                <span className="h-3 w-3 rounded-full bg-rose-500"></span>
                <span>Wrong ({attempt.wrongCount})</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <span className="h-3 w-3 rounded-full bg-slate-500"></span>
                <span>Unattempted ({attempt.skippedCount})</span>
              </div>
            </div>
          </div>

          {/* Performance Score Bar Graph */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl light:border-slate-200 light:bg-white">
            <div>
              <h3 className="text-sm font-bold text-white light:text-slate-900 mb-2">
                Score Comparison Bar Graph
              </h3>

              <div className="h-52 w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} domain={[0, attempt.maxPossibleScore]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '0.75rem',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                      {barData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-800/80 light:border-slate-200">
              <Link
                to={`/solutions/${attempt.id}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-xs font-bold text-white shadow-lg hover:bg-indigo-500 transition-all"
              >
                <BookOpen className="h-4 w-4" />
                View Detailed Question Solutions & Explanations
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>

        {/* Navigation Toolbar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            to={`/instructions/${attempt.categoryId}/${attempt.difficulty}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-xs font-bold text-slate-300 hover:bg-slate-800 light:border-slate-300 light:bg-white light:text-slate-800"
          >
            <RotateCcw className="h-4 w-4" />
            Re-take This Test
          </Link>

          <Link
            to="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-7 py-3 text-xs font-bold text-white shadow-xl hover:from-indigo-500 hover:to-purple-500"
          >
            Return to Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </div>
  );
};
