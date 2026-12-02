import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Award,
  BookOpen,
  Calendar,
  CheckCircle,
  Code,
  GraduationCap,
  Layers,
  Shield,
  User,
} from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col selection:bg-emerald-500/30">
      {/* Top Navbar */}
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
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm font-semibold text-slate-300 hover:text-white">
              Home
            </Link>
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold shadow-md shadow-emerald-500/20"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-4">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Project Specification (BCA-311)</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About FitTrack System
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            A Personalized Fitness and Health Tracking System developed for the Summer Training Project (STR BCA-311), affiliated with Guru Gobind Singh Indraprastha University.
          </p>
        </div>

        {/* Academic Details Cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          <div className="bg-[#111827] p-6 rounded-2xl border border-[#334155]/80 shadow-xl">
            <div className="flex items-center gap-3 mb-4 text-emerald-400">
              <User className="w-6 h-6" />
              <h2 className="text-lg font-bold text-white">Student & Academic Profile</h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Student Name:</span>
                <span className="font-semibold text-white">Simran Arora</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Enrollment Number:</span>
                <span className="font-mono text-emerald-400">07517002024</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Program / Paper:</span>
                <span className="font-semibold text-white">BCA (Batch 2024–2027) / BCA-311</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Institution:</span>
                <span className="text-right font-medium text-white">Tecnia Institute of Advanced Studies</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-400">Project Supervisor:</span>
                <span className="font-semibold text-white">Mr. Indraprakash Srivastav</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#111827] p-6 rounded-2xl border border-[#334155]/80 shadow-xl">
            <div className="flex items-center gap-3 mb-4 text-sky-400">
              <Award className="w-6 h-6" />
              <h2 className="text-lg font-bold text-white">Summer Internship Details</h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Host Organization:</span>
                <span className="font-semibold text-white">MNB Soft Solutions (Noida)</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Domain / Role:</span>
                <span className="font-semibold text-white">Full Stack Web Developer</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Duration:</span>
                <span className="font-medium text-white">16 June 2026 – 17 August 2026</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-400">Certificate Reference:</span>
                <span className="font-mono text-sky-400">MNB0032 (Dated 31-Aug-2026)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Scope and Non-Clinical Notice */}
        <div className="bg-[#1E293B]/70 p-6 rounded-2xl border border-emerald-500/30 mb-12">
          <div className="flex items-start gap-4">
            <Shield className="w-7 h-7 text-emerald-400 shrink-0 mt-1" />
            <div>
              <h3 className="text-base font-bold text-white mb-1">General Activity Tracking System Scope</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                FitTrack is architected exclusively as a personal organization and general health tracking utility. It is expressly not a medical device, clinical advisory tool, or diagnostic instrument. It provides rule-based suggestion engines without prescribing restrictive diets or pressuring users to exercise beyond safe comfort levels.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#334155]/60 py-6 bg-[#111827] text-center text-xs text-slate-400">
        FitTrack – Tecnia Institute of Advanced Studies | GGSIPU Delhi
      </footer>
    </div>
  );
};
