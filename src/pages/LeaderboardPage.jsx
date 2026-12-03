import React, { useState } from 'react';
import { Trophy, Medal, Flame, Zap, Search, Crown, Target, Award } from 'lucide-react';
import { INITIAL_LEADERBOARD } from '../data/leaderboardData';
import { useAuth } from '../context/AuthContext';
import { formatOrdinalRank } from '../utils/formatters';

export const LeaderboardPage = () => {
  const { user } = useAuth();
  const [tab, setTab] = useState('global'); // 'global' | 'weekly'
  const [search, setSearch] = useState('');

  // Combine initial mock leaderboard with logged in user if not present
  let combinedLeaderboard = [...INITIAL_LEADERBOARD];

  if (user) {
    const exists = combinedLeaderboard.find((c) => c.id === user.id || c.username === user.username);
    if (!exists) {
      combinedLeaderboard.push({
        rank: 0,
        id: user.id,
        name: user.name,
        username: user.username || `@${user.name.toLowerCase().replace(/\s+/g, '_')}`,
        avatar: user.avatar,
        xp: user.totalXp || 0,
        testsTaken: 3,
        accuracy: 88,
        streak: user.streak || 1,
        topCategory: user.targetStack?.[0] || 'JavaScript',
        weeklyXp: Math.round((user.totalXp || 0) * 0.4),
        badgesCount: user.unlockedBadges?.length || 1,
        isCurrentUser: true,
      });
    } else {
      // update logged-in user in list
      combinedLeaderboard = combinedLeaderboard.map((item) => {
        if (item.id === user.id || item.username === user.username) {
          return {
            ...item,
            xp: Math.max(item.xp, user.totalXp || 0),
            streak: Math.max(item.streak, user.streak || 1),
            isCurrentUser: true,
          };
        }
        return item;
      });
    }
  }

  // Sort candidates by XP
  combinedLeaderboard.sort((a, b) => {
    const xpA = tab === 'global' ? a.xp : a.weeklyXp;
    const xpB = tab === 'global' ? b.xp : b.weeklyXp;
    return xpB - xpA;
  });

  // Assign dynamic rank numbers
  combinedLeaderboard = combinedLeaderboard.map((item, index) => ({
    ...item,
    rank: index + 1,
  }));

  const filteredList = combinedLeaderboard.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.username.toLowerCase().includes(search.toLowerCase())
  );

  const currentUserRankObj = combinedLeaderboard.find((c) => c.isCurrentUser);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900 transition-colors py-10 pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        
        {/* Top Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold text-amber-400 mb-3">
            <Trophy className="h-4 w-4" />
            <span>Competitive Arena Rankings</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white light:text-slate-900">
            Global Leaderboard
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-400 light:text-slate-600">
            Top candidates ranked by cumulative XP, streak consistency, and accuracy scores.
          </p>
        </div>

        {/* Logged in User Live Rank Banner */}
        {user && currentUserRankObj && (
          <div className="mb-8 rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 p-5 backdrop-blur-xl shadow-xl light:border-slate-200 light:from-indigo-50 light:to-purple-50">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 font-extrabold text-white text-base shadow">
                  #{currentUserRankObj.rank}
                </div>
                <div>
                  <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                    Your Current Standings
                  </p>
                  <p className="text-base font-extrabold text-white light:text-slate-900">
                    {user.name} ({formatOrdinalRank(currentUserRankObj.rank)})
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-bold">
                <div className="flex items-center gap-1 text-indigo-400">
                  <Zap className="h-4 w-4 fill-indigo-400" />
                  <span>{user.totalXp || 0} XP</span>
                </div>
                <div className="flex items-center gap-1 text-orange-400">
                  <Flame className="h-4 w-4 fill-orange-400" />
                  <span>{user.streak || 1}d Streak</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Toolbar: Tabs & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          
          {/* Global vs Weekly Tabs */}
          <div className="flex items-center gap-1 rounded-2xl border border-slate-800 bg-slate-900 p-1.5 light:border-slate-200 light:bg-white w-full sm:w-auto">
            <button
              onClick={() => setTab('global')}
              className={`flex-1 sm:flex-none rounded-xl px-5 py-2 text-xs font-bold transition-all ${
                tab === 'global'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white light:text-slate-600'
              }`}
            >
              All-Time Global
            </button>
            <button
              onClick={() => setTab('weekly')}
              className={`flex-1 sm:flex-none rounded-xl px-5 py-2 text-xs font-bold transition-all ${
                tab === 'weekly'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white light:text-slate-600'
              }`}
            >
              Weekly Contest
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search candidate name..."
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900"
            />
          </div>

        </div>

        {/* Leaderboard Table / Cards */}
        <div className="space-y-3">
          {filteredList.map((candidate) => {
            const isTop1 = candidate.rank === 1;
            const isTop2 = candidate.rank === 2;
            const isTop3 = candidate.rank === 3;

            const displayXp = tab === 'global' ? candidate.xp : candidate.weeklyXp;

            return (
              <div
                key={candidate.id}
                className={`flex items-center justify-between rounded-3xl border p-4 sm:p-5 backdrop-blur-xl transition-all ${
                  candidate.isCurrentUser
                    ? 'border-indigo-500/60 bg-indigo-500/10 light:border-indigo-300 light:bg-indigo-50'
                    : isTop1
                    ? 'border-amber-500/40 bg-amber-500/10 light:border-amber-300 light:bg-amber-50'
                    : isTop2
                    ? 'border-slate-400/40 bg-slate-400/10 light:border-slate-300 light:bg-slate-100'
                    : isTop3
                    ? 'border-amber-700/40 bg-amber-700/10'
                    : 'border-slate-800/80 bg-slate-900/70 light:border-slate-200 light:bg-white'
                }`}
              >
                {/* Rank & Avatar */}
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex h-9 w-9 items-center justify-center font-black text-sm shrink-0">
                    {isTop1 ? (
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-slate-950 font-black shadow-lg shadow-amber-500/30">
                        <Crown className="h-5 w-5 fill-slate-950" />
                      </span>
                    ) : isTop2 ? (
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-300 text-slate-950 font-black shadow">
                        2
                      </span>
                    ) : isTop3 ? (
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-700 text-white font-black shadow">
                        3
                      </span>
                    ) : (
                      <span className="text-slate-400 font-bold">#{candidate.rank}</span>
                    )}
                  </div>

                  <img
                    src={candidate.avatar}
                    alt={candidate.name}
                    className="h-11 w-11 rounded-2xl object-cover ring-2 ring-slate-700 shrink-0"
                  />

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs sm:text-sm font-bold text-white light:text-slate-900">
                        {candidate.name}
                      </h3>
                      {candidate.isCurrentUser && (
                        <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[9px] font-bold text-indigo-400 border border-indigo-500/30">
                          YOU
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {candidate.username} • Top Domain: <strong className="text-indigo-300">{candidate.topCategory}</strong>
                    </p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="flex items-center gap-4 sm:gap-6">
                  
                  <div className="hidden sm:flex flex-col items-end">
                    <span className="text-xs font-bold text-orange-400 flex items-center gap-1">
                      <Flame className="h-3.5 w-3.5 fill-orange-400" />
                      {candidate.streak}d Streak
                    </span>
                    <span className="text-[10px] text-slate-400">{candidate.accuracy}% Accuracy</span>
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="text-sm sm:text-base font-black text-indigo-400 flex items-center gap-1">
                      <Zap className="h-4 w-4 fill-indigo-400" />
                      {displayXp} XP
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">Total Rating</span>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
