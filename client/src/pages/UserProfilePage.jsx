import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';
import {
  User,
  Mail,
  Shield,
  Activity,
  Save,
  CheckCircle2,
  Lock,
} from 'lucide-react';

export const UserProfilePage = () => {
  const { user, updateUser } = useAuth();
  const { addToast } = useToast();

  const [name, setName] = useState(user?.name || '');
  const [fitnessLevel, setFitnessLevel] = useState(user?.profile?.fitness_level || 'Beginner');
  const [goalsOverview, setGoalsOverview] = useState(user?.profile?.fitness_goals_overview || '');
  const [preferredCategories, setPreferredCategories] = useState(
    user?.profile?.preferred_categories || ['Cardio', 'Strength']
  );
  const [age, setAge] = useState(user?.profile?.age || '');
  const [height, setHeight] = useState(user?.profile?.height || '');
  const [weight, setWeight] = useState(user?.profile?.weight || '');
  const [saving, setSaving] = useState(false);

  const toggleCategory = (cat) => {
    if (preferredCategories.includes(cat)) {
      if (preferredCategories.length === 1) {
        addToast('Please keep at least one preferred category.', 'info');
        return;
      }
      setPreferredCategories(preferredCategories.filter((c) => c !== cat));
    } else {
      setPreferredCategories([...preferredCategories, cat]);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      addToast('Name must be at least 2 characters long.', 'error');
      return;
    }

    try {
      setSaving(true);
      const payload = {
        name: name.trim(),
        profile: {
          fitness_level: fitnessLevel,
          preferred_categories: preferredCategories,
          fitness_goals_overview: goalsOverview.trim(),
          age: age ? Number(age) : null,
          height: height ? Number(height) : null,
          weight: weight ? Number(weight) : null,
        },
      };

      const res = await api.put('/users/profile', payload);
      if (res.data.success) {
        updateUser(res.data.user);
        addToast('User profile preferences updated and saved to MongoDB.', 'success');
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to update profile.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          User Profile & Preferences
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Manage your account information, activity categories, and optional profile metrics.
        </p>
      </div>

      <div className="bg-[#1E293B] p-6 sm:p-8 rounded-2xl border border-[#334155]/80 shadow-2xl">
        <form onSubmit={handleSave} className="space-y-6">
          {/* Account Identifiers */}
          <div className="pb-6 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <User className="w-4 h-4 text-emerald-400" />
              <span>Account Credentials</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Display Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#111827] border border-slate-700 rounded-xl text-sm font-medium text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Email Address (Read-only)
                </label>
                <input
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="w-full px-4 py-2.5 bg-slate-900/60 border border-slate-800 rounded-xl text-sm font-medium text-slate-400 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Fitness Preferences */}
          <div className="pb-6 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-sky-400" />
              <span>Activity Preferences</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Self-Assessed Fitness Experience Level
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                    <button
                      type="button"
                      key={lvl}
                      onClick={() => setFitnessLevel(lvl)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                        fitnessLevel === lvl
                          ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                          : 'bg-[#111827] border-slate-700 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Preferred Exercise Categories (Select 1 or more)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {['Cardio', 'Strength', 'Flexibility', 'Core'].map((cat) => (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => toggleCategory(cat)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border text-center transition-all ${
                        preferredCategories.includes(cat)
                          ? 'bg-sky-500/15 border-sky-500/50 text-sky-300'
                          : 'bg-[#111827] border-slate-700 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Personal Fitness Focus / Motivation
                </label>
                <textarea
                  rows="2"
                  value={goalsOverview}
                  onChange={(e) => setGoalsOverview(e.target.value)}
                  placeholder="e.g. Build cardiovascular stamina and practice evening stretches..."
                  className="w-full p-3 bg-[#111827] border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Optional Physical Attributes (Report Data Dictionary Table 3.2 Compliance) */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Optional Attributes (Non-Prescriptive)</span>
              </h3>
              <span className="text-[11px] text-slate-400 italic">Optional sensitive fields</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Age (years)
                </label>
                <input
                  type="number"
                  min="10"
                  max="120"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 22"
                  className="w-full px-3 py-2 bg-[#111827] border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Height (cm)
                </label>
                <input
                  type="number"
                  min="50"
                  max="250"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="e.g. 165"
                  className="w-full px-3 py-2 bg-[#111827] border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  min="20"
                  max="300"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 60"
                  className="w-full px-3 py-2 bg-[#111827] border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              Note: FitTrack respects body neutrality. These optional attributes are stored safely and never used to generate restrictive diets or body-image comparisons.
            </p>
          </div>

          {/* Action button */}
          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all hover:scale-105 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving Changes...' : 'Save Profile Preferences'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
