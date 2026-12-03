import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import { BarChart3, TrendingUp, Target, Clock, Zap, Award, Layers } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getUserAttempts } from '../utils/storage';
import { QUIZ_CATEGORIES } from '../data/categories';

export const AnalyticsPage = () => {
  const { user } = useAuth();
  const attempts = user ? getUserAttempts(user.id) : [];

  // Line Chart Data: Score progress chronologically
  const scoreLineData = attempts.slice().reverse().map((att, idx) => ({
    name: `Test ${idx + 1}`,
    score: att.score,
    accuracy: att.accuracy,
    category: att.categoryName,
  }));

  // Category proficiency breakdown
  const categoryProficiencyMap = {};
  QUIZ_CATEGORIES.forEach((cat) => {
    categoryProficiencyMap[cat.id] = { name: cat.name, totalScore: 0, count: 0, accuracySum: 0 };
  });

  attempts.forEach((att) => {
    if (categoryProficiencyMap[att.categoryId]) {
      categoryProficiencyMap[att.categoryId].totalScore += att.score;
      categoryProficiencyMap[att.categoryId].accuracySum += att.accuracy;
      categoryProficiencyMap[att.categoryId].count += 1;
    }
  });

  const categoryBarData = Object.values(categoryProficiencyMap)
    .filter((c) => c.count > 0)
    .map((c) => ({
      category: c.name,
      avgAccuracy: Math.round(c.accuracySum / c.count),
      testsTaken: c.count,
    }));

  // Overall Stats
  const totalAttempts = attempts.length;
  const overallAccuracy = totalAttempts > 0
    ? Math.round(attempts.reduce((acc, curr) => acc + (curr.accuracy || 0), 0) / totalAttempts)
    : 0;
  const totalCorrect = attempts.reduce((acc, curr) => acc + (curr.correctCount || 0), 0);
  const totalWrong = attempts.reduce((acc, curr) => acc + (curr.wrongCount || 0), 0);
  const totalSkipped = attempts.reduce((acc, curr) => acc + (curr.skippedCount || 0), 0);

  const pieData = [
    { name: 'Correct (+4)', value: totalCorrect || 1, color: '#10b981' },
    { name: 'Wrong (-1)', value: totalWrong || 1, color: '#ef4444' },
    { name: 'Skipped (0)', value: totalSkipped || 1, color: '#64748b' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900 transition-colors py-10 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-slate-800 pb-6 light:border-slate-200">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-indigo-400" />
            <h1 className="text-2xl sm:text-3xl font-black text-white light:text-slate-900">
              Performance Analytics & Diagnostics
            </h1>
          </div>
          <p className="mt-1 text-xs text-slate-400 light:text-slate-600">
            Deep statistical breakdown of your score trajectory, category strengths, accuracy metrics, and speed pacing.
          </p>
        </div>

        {/* Top Summary Metric Cards */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-5 text-center">
            <TrendingUp className="h-5 w-5 text-indigo-400 mx-auto mb-1" />
            <span className="text-2xl font-black text-indigo-400">{overallAccuracy}%</span>
            <p className="text-[11px] font-bold text-indigo-300 uppercase mt-0.5">Overall Accuracy</p>
          </div>

          <div className="rounded-2xl border border-purple-500/20 bg-purple-500/10 p-5 text-center">
            <Layers className="h-5 w-5 text-purple-400 mx-auto mb-1" />
            <span className="text-2xl font-black text-purple-400">{totalAttempts}</span>
            <p className="text-[11px] font-bold text-purple-300 uppercase mt-0.5">Tests Completed</p>
          </div>

          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5 text-center">
            <Zap className="h-5 w-5 text-emerald-400 mx-auto mb-1" />
            <span className="text-2xl font-black text-emerald-400">{user?.totalXp || 0}</span>
            <p className="text-[11px] font-bold text-emerald-300 uppercase mt-0.5">Total XP Earned</p>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-5 text-center">
            <Award className="h-5 w-5 text-amber-400 mx-auto mb-1" />
            <span className="text-2xl font-black text-amber-400">{user?.unlockedBadges?.length || 0}</span>
            <p className="text-[11px] font-bold text-amber-300 uppercase mt-0.5">Badges Unlocked</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Score Trajectory Line Chart */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl light:border-slate-200 light:bg-white">
            <h3 className="text-sm font-bold text-white light:text-slate-900 mb-1">
              Score Progress Over Time
            </h3>
            <p className="text-[11px] text-slate-400 mb-4">Chronological score trajectory across past tests</p>

            <div className="h-64 w-full">
              {scoreLineData.length === 0 ? (
                <div className="flex h-full items-center justify-center text-xs text-slate-500">
                  Take tests to populate trajectory graph.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={scoreLineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '0.75rem',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} dot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Category Proficiency Bar Chart */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl light:border-slate-200 light:bg-white">
            <h3 className="text-sm font-bold text-white light:text-slate-900 mb-1">
              Category Accuracy Strength
            </h3>
            <p className="text-[11px] text-slate-400 mb-4">Average accuracy % per technical domain</p>

            <div className="h-64 w-full">
              {categoryBarData.length === 0 ? (
                <div className="flex h-full items-center justify-center text-xs text-slate-500">
                  No category data recorded yet.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryBarData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="category" stroke="#94a3b8" fontSize={10} interval={0} />
                    <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '0.75rem',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="avgAccuracy" fill="#a855f7" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

        </div>

        {/* Aggregate Question Distribution */}
        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl light:border-slate-200 light:bg-white">
          <h3 className="text-sm font-bold text-white light:text-slate-900 mb-4">
            Cumulative Question Response Distribution
          </h3>

          <div className="flex flex-col md:flex-row items-center justify-around gap-6">
            <div className="h-56 w-full max-w-sm">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                    {pieData.map((entry, index) => (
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-lg">
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-center">
                <span className="text-xl font-extrabold text-emerald-400">{totalCorrect}</span>
                <p className="text-xs font-semibold text-emerald-300 mt-0.5">Total Correct</p>
              </div>

              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-center">
                <span className="text-xl font-extrabold text-rose-400">{totalWrong}</span>
                <p className="text-xs font-semibold text-rose-300 mt-0.5">Total Wrong</p>
              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-4 text-center light:bg-slate-100">
                <span className="text-xl font-extrabold text-slate-300 light:text-slate-700">{totalSkipped}</span>
                <p className="text-xs font-semibold text-slate-400 mt-0.5">Total Skipped</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
