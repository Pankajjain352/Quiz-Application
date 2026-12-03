import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { History, Search, Trophy, Clock, Target, ArrowRight, RotateCcw, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getUserAttempts } from '../utils/storage';
import { formatDate } from '../utils/formatters';

export const HistoryPage = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('all');

  const attempts = user ? getUserAttempts(user.id) : [];

  const filteredAttempts = attempts.filter((att) => {
    const matchSearch = att.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchDiff = filterDifficulty === 'all' || att.difficulty === filterDifficulty;
    return matchSearch && matchDiff;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900 transition-colors py-10 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6 light:border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <History className="h-6 w-6 text-indigo-400" />
              <h1 className="text-2xl sm:text-3xl font-black text-white light:text-slate-900">
                Candidate Test History
              </h1>
            </div>
            <p className="mt-1 text-xs text-slate-400 light:text-slate-600">
              View all your completed competitive assessments, past scores, accuracy breakdowns, and solutions.
            </p>
          </div>

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-indigo-500"
          >
            Start New Test
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search category (e.g. JavaScript)..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900 pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="h-4 w-4 text-slate-400" />
            <span className="text-xs text-slate-400">Difficulty:</span>
            <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900 p-1 light:border-slate-200 light:bg-white">
              {['all', 'easy', 'medium', 'hard'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setFilterDifficulty(lvl)}
                  className={`rounded-lg px-3 py-1 text-xs font-bold uppercase transition-colors ${
                    filterDifficulty === lvl
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Attempts History Table / Cards */}
        <div className="mt-6">
          {filteredAttempts.length === 0 ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-12 text-center light:border-slate-200 light:bg-white">
              <Trophy className="h-10 w-10 text-slate-600 mx-auto mb-3 opacity-40" />
              <h3 className="text-sm font-bold text-white light:text-slate-900">No test attempts matched your filter.</h3>
              <p className="text-xs text-slate-500 mt-1">Try clearing your search query or launching a test from the candidate dashboard.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAttempts.map((att) => (
                <div
                  key={att.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg backdrop-blur-xl transition-all hover:border-slate-700 light:border-slate-200 light:bg-white"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-lg font-black shrink-0">
                      {att.grade || 'A'}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-white light:text-slate-900">
                          {att.categoryName}
                        </h3>
                        <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-[10px] font-bold text-slate-300 uppercase">
                          {att.difficulty}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Attempted on {formatDate(att.timestamp)}
                      </p>
                    </div>
                  </div>

                  {/* Score & Metrics */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-800 light:border-slate-100">
                    <div className="text-left sm:text-right">
                      <p className="text-sm font-black text-emerald-400">
                        {att.score} / {att.maxPossibleScore} <span className="text-xs text-slate-400 font-normal">Marks</span>
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {att.accuracy}% Accuracy • {Math.floor((att.timeSpentSeconds || 0) / 60)}m spent
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/result/${att.id}`}
                        className="rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-slate-700 light:border-slate-300 light:bg-slate-100 light:text-slate-800"
                      >
                        Result Card
                      </Link>
                      <Link
                        to={`/solutions/${att.id}`}
                        className="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow hover:bg-indigo-500"
                      >
                        Solutions
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
