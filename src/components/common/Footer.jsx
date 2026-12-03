import React from 'react';
import { Trophy, Globe, Code2, Heart, ShieldCheck, Cpu } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export const Footer = () => {
  const location = useLocation();

  if (location.pathname.startsWith('/quiz/')) {
    return null;
  }

  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950 text-slate-400 light:border-slate-200 light:bg-slate-50 light:text-slate-600 transition-colors py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-md">
                <Trophy className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white light:text-slate-900">QuizArena</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 light:text-slate-500">
              Professional competitive assessment portal designed for software developers, computer science engineers, and interview candidates.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:border-indigo-500 hover:text-white transition-colors light:border-slate-300 light:bg-white"
                title="GitHub Repository"
              >
                <Code2 className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:border-indigo-500 hover:text-white transition-colors light:border-slate-300 light:bg-white"
                title="LinkedIn Showcase"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Test Categories */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 light:text-slate-800">
              Categories
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li><span className="hover:text-indigo-400 cursor-pointer">JavaScript & React</span></li>
              <li><span className="hover:text-indigo-400 cursor-pointer">HTML5 & CSS3</span></li>
              <li><span className="hover:text-indigo-400 cursor-pointer">DSA & Algorithms</span></li>
              <li><span className="hover:text-indigo-400 cursor-pointer">Java & C++</span></li>
              <li><span className="hover:text-indigo-400 cursor-pointer">DBMS & SQL</span></li>
              <li><span className="hover:text-indigo-400 cursor-pointer">OS & Computer Networks</span></li>
            </ul>
          </div>

          {/* Platform Features */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 light:text-slate-800">
              Exam System
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> NTA / GATE Standard Rules</li>
              <li className="flex items-center gap-1.5"><Cpu className="h-3.5 w-3.5 text-indigo-400" /> Real-time Negative Marking (+4/-1)</li>
              <li>Timed MCQ Interface</li>
              <li>Visual Recharts Analytics</li>
              <li>Global & Weekly Leaderboard</li>
              <li>Badges & XP Rewards</li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 light:text-slate-800">
              Technology Stack
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-slate-400 light:text-slate-500">
              Built with React 19, JavaScript ES6+, Tailwind CSS v4, React Router 7, Recharts, and LocalStorage engine.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
              Client Engine Operational
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800/60 pt-6 text-center text-xs text-slate-500 light:border-slate-200 light:text-slate-500">
          <p>© {new Date().getFullYear()} QuizArena. Designed for GitHub Showcase & Portfolio Resume.</p>
        </div>
      </div>
    </footer>
  );
};
