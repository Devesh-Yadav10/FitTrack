import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  ShieldCheck,
  LineChart,
  Target,
  Sparkles,
  Layers,
  Database,
  CheckCircle2,
  Lock,
} from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col selection:bg-emerald-500/30">
      {/* Navigation Bar */}
      <header className="h-20 border-b border-[#334155]/60 backdrop-blur-md sticky top-0 z-40 bg-[#0B1120]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-sky-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Activity className="w-6 h-6 text-slate-950 font-bold" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">
              Fit<span className="text-emerald-400">Track</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-emerald-400 transition-colors">How It Works</a>
            <a href="#architecture" className="hover:text-emerald-400 transition-colors">Tech Stack</a>
            <Link to="/about" className="hover:text-emerald-400 transition-colors">About TIAS STR</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-slate-200 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(255,255,255,0))] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-6 animate-pulse">
            <Sparkles className="w-4 h-4" />
            <span>Summer Training Project (BCA-311) | TIAS - GGSIPU</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight sm:leading-none">
            Your Fitness Journey, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400">Organized.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            FitTrack brings order to your daily health routines. Replace scattered notebooks and spreadsheets with a single, responsive dashboard backed by persistent MongoDB storage and interactive analytics.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <span>Start Tracking Free</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-semibold text-base transition-colors flex items-center justify-center"
            >
              Explore Demo Account
            </Link>
          </div>

          {/* Interactive UI Mockup Preview */}
          <div className="mt-16 max-w-5xl mx-auto rounded-2xl bg-gradient-to-b from-[#1E293B] to-[#111827] p-2 sm:p-4 border border-[#334155] shadow-2xl shadow-emerald-950/40">
            <div className="bg-[#0B1120] rounded-xl p-4 sm:p-6 text-left border border-slate-800">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs text-slate-400 ml-2 font-mono">https://fittrack.local/dashboard</span>
                </div>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Live Preview
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                <div className="bg-[#1E293B] p-4 rounded-xl border border-slate-700/60">
                  <p className="text-xs text-slate-400">Total Workouts</p>
                  <p className="text-2xl font-bold text-white mt-1">14</p>
                  <span className="text-[11px] text-emerald-400 font-medium">Logged Sessions</span>
                </div>
                <div className="bg-[#1E293B] p-4 rounded-xl border border-slate-700/60">
                  <p className="text-xs text-slate-400">Activity Duration</p>
                  <p className="text-2xl font-bold text-white mt-1">480m</p>
                  <span className="text-[11px] text-sky-400 font-medium">8.0 Active Hours</span>
                </div>
                <div className="bg-[#1E293B] p-4 rounded-xl border border-slate-700/60">
                  <p className="text-xs text-slate-400">Active Goals</p>
                  <p className="text-2xl font-bold text-white mt-1">2</p>
                  <span className="text-[11px] text-amber-400 font-medium">In Progress</span>
                </div>
                <div className="bg-[#1E293B] p-4 rounded-xl border border-slate-700/60">
                  <p className="text-xs text-slate-400">Goals Completed</p>
                  <p className="text-2xl font-bold text-white mt-1">1</p>
                  <span className="text-[11px] text-emerald-400 font-medium">Milestone Achieved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-[#111827]/60 border-t border-[#334155]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-bold tracking-widest text-emerald-400 mb-2">Core Capabilities</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Engineered for Clear, Motivating Fitness Habits</h3>
            <p className="mt-4 text-slate-400">FitTrack avoids intrusive clinical diagnostics or unhealthy body pressures, concentrating purely on user-owned activity logging and goal follow-through.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-[#1E293B]/80 border border-[#334155]/60 hover:border-emerald-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Goal Management</h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                Define session counts or duration milestones. Pause, resume, or mark goals complete as life routines evolve.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#1E293B]/80 border border-[#334155]/60 hover:border-sky-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-5">
                <Layers className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">24+ Exercise Library</h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                Filter across Cardio, Strength, Flexibility, and Core exercises with difficulty ratings, muscle focus, and safety guidelines.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#1E293B]/80 border border-[#334155]/60 hover:border-emerald-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-5">
                <LineChart className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Analytics & Trends</h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                Weekly workout charts, monthly activity progressions, and category distribution calculations powered directly by MongoDB.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Banner */}
      <section id="architecture" className="py-16 border-t border-[#334155]/60 bg-[#0B1120]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">MERN Stack Architecture</p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-slate-300">
            <span className="px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700">React.js & Vite</span>
            <span className="px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700">Tailwind CSS</span>
            <span className="px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700">Node.js & Express.js</span>
            <span className="px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700">MongoDB & Mongoose</span>
            <span className="px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700">JWT & bcryptjs</span>
            <span className="px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700">Recharts & Lucide</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#334155]/60 py-8 bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            FitTrack – Developed for Summer Training Project (BCA-311), Tecnia Institute of Advanced Studies, GGSIPU.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-emerald-400">Academic Details</Link>
            <Link to="/login" className="hover:text-emerald-400">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
