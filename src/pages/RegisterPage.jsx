import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trophy, User, Mail, Lock, UserPlus, AlertCircle, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const RegisterPage = () => {
  const { register, login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    try {
      register({
        name,
        email,
        password,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        targetStack: ['JavaScript', 'React', 'DSA'],
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed.');
    }
  };

  const handleDemoLogin = () => {
    setError('');
    try {
      login('demo@quizarena.com', 'demo');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900">
      
      <div className="w-full max-w-md space-y-6 rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl light:border-slate-200 light:bg-white">
        
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-600/30">
            <Trophy className="h-6 w-6 text-white" />
          </div>
          <h2 className="mt-4 text-2xl font-black text-white light:text-slate-900">
            Create QuizArena Account
          </h2>
          <p className="mt-1 text-xs text-slate-400 light:text-slate-600">
            Register to take competitive tests, save scores, and track progress.
          </p>
        </div>

        {/* Demo Account Fast-Track Pill */}
        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-3.5 text-center">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-indigo-400 mb-1">
            <Sparkles className="h-4 w-4" />
            <span>Instant Demo Candidate</span>
          </div>
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2 text-xs font-bold text-white shadow hover:bg-indigo-500 transition-all"
          >
            Explore as Demo Candidate (Alex Rivera)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-xs text-rose-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-semibold text-slate-300 light:text-slate-700 mb-1">
              Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rohan Sharma"
                className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 light:border-slate-300 light:bg-slate-50 light:text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 light:text-slate-700 mb-1">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rohan@example.com"
                className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 light:border-slate-300 light:bg-slate-50 light:text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 light:text-slate-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 light:border-slate-300 light:bg-slate-50 light:text-slate-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-3 text-xs font-bold text-white shadow-xl hover:from-indigo-500 hover:to-purple-500 transition-all mt-2"
          >
            <UserPlus className="h-4 w-4" />
            Register Account
          </button>
        </form>

        <div className="text-center text-xs text-slate-400 light:text-slate-600 pt-2 border-t border-slate-800 light:border-slate-200">
          Already registered?{' '}
          <Link to="/login" className="font-bold text-indigo-400 hover:underline">
            Login Here
          </Link>
        </div>

      </div>
    </div>
  );
};
