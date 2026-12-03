import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trophy,
  Zap,
  Flame,
  Target,
  Play,
  Clock,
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
  History,
  Award,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { QUIZ_CATEGORIES, DIFFICULTY_LEVELS } from '../data/categories';
import { getUserAttempts } from '../utils/storage';
import { BADGES } from '../data/badges';
import { formatDate } from '../utils/formatters';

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

export const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [selectedDifficulty, setSelectedDifficulty] = useState('medium');
  const userAttempts = user ? getUserAttempts(user.id) : [];

  // User stats
  const totalAttemptsCount = userAttempts.length;
  const avgAccuracy = totalAttemptsCount > 0
    ? Math.round(userAttempts.reduce((acc, curr) => acc + (curr.accuracy || 0), 0) / totalAttemptsCount)
    : 0;

  const unlockedBadgeIds = new Set(user?.unlockedBadges || []);

  // When user selects a subject, navigate to Guidelines / Instructions page first!
  const handleSelectSubject = (categoryId) => {
    navigate(`/instructions/${categoryId}/${selectedDifficulty}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900 transition-colors pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        
        {/* Candidate Welcome Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 p-6 shadow-2xl backdrop-blur-xl light:border-slate-200 light:from-indigo-50 light:via-white light:to-purple-50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            <div className="flex items-center gap-4">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="h-16 w-16 rounded-2xl object-cover ring-4 ring-indigo-500/30 shadow-lg shrink-0"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-white light:text-slate-900">
                    Welcome, {user?.name}!
                  </h1>
                </div>
                <p className="text-xs text-slate-400 light:text-slate-600 mt-0.5">
                  Select a subject below to view test guidelines and launch your MCQ assessment.
                </p>
              </div>
            </div>

            {/* Live Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-indigo-500/20 bg-slate-900/90 px-4 py-2.5 min-w-[85px] light:bg-white light:border-slate-200">
                <div className="flex items-center gap-1 text-indigo-400">
                  <Zap className="h-4 w-4 fill-indigo-400" />
                  <span className="text-base font-extrabold">{user?.totalXp || 0}</span>
                </div>
                <span className="text-[10px] font-semibold text-slate-400 uppercase">XP Score</span>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-orange-500/20 bg-slate-900/90 px-4 py-2.5 min-w-[85px] light:bg-white light:border-slate-200">
                <div className="flex items-center gap-1 text-orange-400">
                  <Flame className="h-4 w-4 fill-orange-400" />
                  <span className="text-base font-extrabold">{user?.streak || 1}</span>
                </div>
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Streak</span>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/20 bg-slate-900/90 px-4 py-2.5 min-w-[85px] light:bg-white light:border-slate-200">
                <div className="flex items-center gap-1 text-emerald-400">
                  <Target className="h-4 w-4" />
                  <span className="text-base font-extrabold">{avgAccuracy}%</span>
                </div>
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Accuracy</span>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-purple-500/20 bg-slate-900/90 px-4 py-2.5 min-w-[85px] light:bg-white light:border-slate-200">
                <div className="flex items-center gap-1 text-purple-400">
                  <Trophy className="h-4 w-4" />
                  <span className="text-base font-extrabold">{totalAttemptsCount}</span>
                </div>
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Tests</span>
              </div>
            </div>

          </div>
        </div>

        {/* Toolbar: Difficulty & Guidelines Info */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-white light:text-slate-900">
              Quiz Subjects
            </h2>
            <p className="text-xs text-slate-400 light:text-slate-600">
              Scoring scheme: <strong className="text-emerald-400">+4 Correct</strong> | <strong className="text-rose-400">-1 Wrong</strong> | <strong>0 Unattempted</strong>
            </p>
          </div>

          {/* Difficulty selector pill */}
          <div className="flex items-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-900 p-1.5 light:border-slate-200 light:bg-white">
            {Object.values(DIFFICULTY_LEVELS).map((diff) => {
              const isSelected = selectedDifficulty === diff.id;
              return (
                <button
                  key={diff.id}
                  onClick={() => setSelectedDifficulty(diff.id)}
                  className={`rounded-xl px-4 py-1.5 text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white light:text-slate-600'
                  }`}
                >
                  {diff.name} ({diff.timeLimitMinutes}m)
                </button>
              );
            })}
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {QUIZ_CATEGORIES.map((cat) => {
            const IconComp = ICON_MAP[cat.iconName] || Code2;
            return (
              <div
                key={cat.id}
                onClick={() => handleSelectSubject(cat.id)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/80 p-5 backdrop-blur-md cursor-pointer transition-all hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 light:border-slate-200 light:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-950 light:border-slate-200 light:bg-slate-50"
                      style={{ color: cat.accentColor }}
                    >
                      <IconComp className="h-5 w-5" />
                    </div>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${cat.badgeColor}`}>
                      {cat.totalQuestions} Questions
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white light:text-slate-900 group-hover:text-indigo-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 light:text-slate-600 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800/60 light:border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="h-3.5 w-3.5 text-indigo-400" />
                    <span>{DIFFICULTY_LEVELS[selectedDifficulty].timeLimitMinutes} Mins</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectSubject(cat.id);
                    }}
                    className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-indigo-500 transition-all group-hover:scale-105"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    View Guidelines & Start
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Attempts & Badges */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Recent Attempts List */}
          <div className="lg:col-span-2 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl light:border-slate-200 light:bg-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white light:text-slate-900">
                  Previous Saved Scores
                </h3>
              </div>
              <Link to="/history" className="text-xs font-bold text-indigo-400 hover:underline">
                View All History →
              </Link>
            </div>

            {userAttempts.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <p className="text-xs font-semibold">No previous scores saved yet.</p>
                <p className="text-[11px] text-slate-600 mt-1">Select a subject above to attempt your first test!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {userAttempts.slice(0, 4).map((att) => (
                  <div
                    key={att.id}
                    className="flex items-center justify-between rounded-2xl border border-slate-800/80 bg-slate-950/60 p-3.5 transition-colors light:border-slate-100 light:bg-slate-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 font-bold border border-indigo-500/20 text-xs">
                        {att.grade || 'A'}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white light:text-slate-900">
                          {att.categoryName} ({att.difficulty?.toUpperCase()})
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          {formatDate(att.timestamp)} • Score: <strong className="text-emerald-400">{att.score}</strong> / {att.maxPossibleScore} ({att.accuracy}% Acc)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/result/${att.id}`}
                        className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 light:border-slate-300 light:bg-white light:text-slate-800"
                      >
                        Result & Graph
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Badges Preview */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl light:border-slate-200 light:bg-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-400" />
                <h3 className="text-base font-bold text-white light:text-slate-900">
                  Earned Badges ({unlockedBadgeIds.size} / {BADGES.length})
                </h3>
              </div>
              <Link to="/profile" className="text-xs font-bold text-amber-400 hover:underline">
                Profile
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {BADGES.slice(0, 6).map((b) => {
                const isUnlocked = unlockedBadgeIds.has(b.id);
                return (
                  <div
                    key={b.id}
                    className={`flex flex-col items-center rounded-2xl border p-2.5 text-center transition-all ${
                      isUnlocked
                        ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                        : 'border-slate-800/60 bg-slate-950/40 text-slate-600 opacity-50 light:border-slate-200 light:bg-slate-100'
                    }`}
                  >
                    <Award className={`h-5 w-5 mb-1 ${isUnlocked ? 'text-amber-400' : 'text-slate-600'}`} />
                    <span className="text-xs font-bold truncate max-w-full">{b.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
