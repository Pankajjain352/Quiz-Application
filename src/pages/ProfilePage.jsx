import React, { useState } from 'react';
import {
  User,
  Edit3,
  Award,
  Zap,
  Flame,
  Target,
  Trophy,
  Check,
  Moon,
  Sun,
  Trash2,
  Lock,
  X,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { BADGES } from '../data/badges';
import { getUserAttempts } from '../utils/storage';

const AVATAR_OPTIONS = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
];

export const ProfilePage = () => {
  const { user, updateProfile, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editBio, setEditBio] = useState(user?.bio || '');
  const [editAvatar, setEditAvatar] = useState(user?.avatar || AVATAR_OPTIONS[0]);

  const attempts = user ? getUserAttempts(user.id) : [];
  const unlockedSet = new Set(user?.unlockedBadges || []);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      bio: editBio,
      avatar: editAvatar,
    });
    setIsEditModalOpen(false);
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to reset all your test history and local storage data?')) {
      localStorage.clear();
      window.location.href = '/';
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900 transition-colors py-10 pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        
        {/* Top Header Card */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl light:border-slate-200 light:bg-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            
            <div className="flex items-center gap-5">
              <img
                src={user.avatar}
                alt={user.name}
                className="h-20 w-20 sm:h-24 sm:w-24 rounded-3xl object-cover ring-4 ring-indigo-500/30 shadow-xl"
              />

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-white light:text-slate-900">
                    {user.name}
                  </h1>
                  <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-xs font-bold text-indigo-400">
                    {user.username || '@candidate'}
                  </span>
                </div>

                <p className="mt-1 text-xs text-slate-400 light:text-slate-600 max-w-md">
                  {user.bio || 'Competitive Developer Candidate'}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {user.targetStack?.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300 light:bg-slate-100 light:text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Edit Button */}
            <button
              onClick={() => {
                setEditName(user.name);
                setEditBio(user.bio || '');
                setEditAvatar(user.avatar);
                setIsEditModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-200 hover:bg-slate-700 light:border-slate-300 light:bg-slate-100 light:text-slate-800"
            >
              <Edit3 className="h-4 w-4" />
              Edit Candidate Profile
            </button>

          </div>
        </div>

        {/* Stats Summary Grid */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-indigo-500/20 bg-slate-900/80 p-4 text-center light:bg-white light:border-slate-200">
            <Zap className="h-5 w-5 text-indigo-400 mx-auto mb-1 fill-indigo-400" />
            <span className="text-2xl font-black text-indigo-400">{user.totalXp || 0}</span>
            <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">Total XP</p>
          </div>

          <div className="rounded-2xl border border-orange-500/20 bg-slate-900/80 p-4 text-center light:bg-white light:border-slate-200">
            <Flame className="h-5 w-5 text-orange-400 mx-auto mb-1 fill-orange-400" />
            <span className="text-2xl font-black text-orange-400">{user.streak || 1}</span>
            <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">Active Streak</p>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-slate-900/80 p-4 text-center light:bg-white light:border-slate-200">
            <Award className="h-5 w-5 text-amber-400 mx-auto mb-1" />
            <span className="text-2xl font-black text-amber-400">{unlockedSet.size} / {BADGES.length}</span>
            <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">Badges Earned</p>
          </div>

          <div className="rounded-2xl border border-emerald-500/20 bg-slate-900/80 p-4 text-center light:bg-white light:border-slate-200">
            <Trophy className="h-5 w-5 text-emerald-400 mx-auto mb-1" />
            <span className="text-2xl font-black text-emerald-400">{attempts.length}</span>
            <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">Tests Attempted</p>
          </div>
        </div>

        {/* Earned Badges Showcase */}
        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl light:border-slate-200 light:bg-white">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-400" />
              <h3 className="text-base font-bold text-white light:text-slate-900">
                Achievements & Badges Matrix
              </h3>
            </div>
            <span className="text-xs font-semibold text-slate-400">
              {unlockedSet.size} of {BADGES.length} Unlocked
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BADGES.map((b) => {
              const isUnlocked = unlockedSet.has(b.id);
              return (
                <div
                  key={b.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition-all ${
                    isUnlocked
                      ? 'border-amber-500/30 bg-amber-500/10 text-slate-100 light:bg-amber-50 shadow-md'
                      : 'border-slate-800 bg-slate-950/40 text-slate-500 opacity-50 light:border-slate-200 light:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Award className={`h-7 w-7 ${isUnlocked ? 'text-amber-400 animate-bounce' : 'text-slate-600'}`} />
                    <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                      isUnlocked ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {b.rarity}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-extrabold text-white light:text-slate-900">{b.name}</h4>
                    <p className="mt-1 text-[11px] text-slate-400 light:text-slate-600 leading-snug">
                      {b.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-800/60 light:border-slate-200 flex items-center gap-1 text-[10px] font-bold">
                    {isUnlocked ? (
                      <span className="text-emerald-400 flex items-center gap-1">
                        <Check className="h-3 w-3" /> Unlocked
                      </span>
                    ) : (
                      <span className="text-slate-500 flex items-center gap-1">
                        <Lock className="h-3 w-3" /> Locked
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Preferences & Reset Data */}
        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl light:border-slate-200 light:bg-white">
          <h3 className="text-base font-bold text-white light:text-slate-900 mb-4">
            Preferences & Data Controls
          </h3>

          <div className="space-y-4">
            
            <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/60 p-4 light:border-slate-200 light:bg-slate-50">
              <div>
                <p className="text-xs font-bold text-white light:text-slate-900">Color Theme Preference</p>
                <p className="text-[11px] text-slate-400">Switch between dark mode and high-contrast light mode.</p>
              </div>

              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-slate-700 light:border-slate-300 light:bg-white light:text-slate-800"
              >
                {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
                {isDark ? 'Light Theme' : 'Dark Theme'}
              </button>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4">
              <div>
                <p className="text-xs font-bold text-rose-400">Reset Local Storage Data</p>
                <p className="text-[11px] text-rose-300/80">Wipe saved attempt history, XP score, and restore default state.</p>
              </div>

              <button
                onClick={handleClearData}
                className="flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-500 shadow"
              >
                <Trash2 className="h-4 w-4" />
                Reset All Data
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl light:border-slate-200 light:bg-white">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 light:border-slate-200 mb-4">
              <h3 className="text-sm font-bold text-white light:text-slate-900">
                Edit Candidate Profile
              </h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 light:text-slate-700 mb-2">
                  Select Avatar
                </label>
                <div className="flex items-center justify-between gap-2">
                  {AVATAR_OPTIONS.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setEditAvatar(img)}
                      className={`rounded-full transition-transform ${
                        editAvatar === img ? 'ring-4 ring-indigo-500 scale-110' : 'opacity-50'
                      }`}
                    >
                      <img src={img} alt="Avatar option" className="h-10 w-10 rounded-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 light:text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs text-white light:border-slate-300 light:bg-slate-50 light:text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 light:text-slate-700 mb-1">
                  Bio / Candidate Summary
                </label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs text-white light:border-slate-300 light:bg-slate-50 light:text-slate-900"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white shadow hover:bg-indigo-500"
              >
                Save Profile Changes
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
