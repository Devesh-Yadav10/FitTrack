import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Activity,
  Dumbbell,
  Target,
  Clock,
  CheckCircle2,
  TrendingUp,
  Plus,
  Flame,
  ArrowRight,
  Sparkles,
  Calendar,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';

const CATEGORY_COLORS = {
  Cardio: '#10B981',
  Strength: '#38BDF8',
  Flexibility: '#F59E0B',
  Core: '#A855F7',
};

export const DashboardPage = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await api.get('/dashboard');
      if (res.data.success) {
        setData(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching dashboard:', err);
      setError('Could not load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
          <p className="text-sm font-medium text-slate-400">Loading your fitness dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-[#1E293B] p-8 rounded-2xl border border-slate-700 text-center max-w-lg mx-auto mt-10">
        <Activity className="w-12 h-12 text-rose-400 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-white mb-2">Failed to load dashboard</h3>
        <p className="text-sm text-slate-400 mb-6">{error || 'An unexpected error occurred.'}</p>
        <button
          onClick={fetchDashboard}
          className="px-5 py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl text-sm"
        >
          Try Again
        </button>
      </div>
    );
  }

  const { summary, weeklyActivity, categoryDistribution, monthlyTrend, recentWorkouts, activeGoals } = data;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome & Quick Actions Banner */}
      <div className="bg-gradient-to-r from-[#1E293B] via-[#111827] to-[#1E293B] p-6 sm:p-8 rounded-2xl border border-[#334155]/80 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready for today's session?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome back, <span className="text-emerald-400">{user?.name || 'Athlete'}</span>
          </h2>
          <p className="mt-1 text-sm text-slate-300 max-w-xl">
            Track your activity, monitor goal milestones, and maintain regular workout routines.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/workouts/new"
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Log Workout</span>
          </Link>
          <Link
            to="/goals"
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-semibold flex items-center gap-2 transition-colors"
          >
            <Target className="w-4 h-4 text-sky-400" />
            <span>Manage Goals</span>
          </Link>
        </div>
      </div>

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-[#1E293B] p-5 rounded-2xl border border-[#334155]/80 shadow-lg relative overflow-hidden group hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Workouts</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Dumbbell className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black text-white">{summary.totalWorkouts}</span>
            <span className="text-xs text-slate-400 ml-2 font-medium">sessions</span>
          </div>
          <div className="mt-2 text-xs text-emerald-400 font-medium flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>All verified records</span>
          </div>
        </div>

        <div className="bg-[#1E293B] p-5 rounded-2xl border border-[#334155]/80 shadow-lg relative overflow-hidden group hover:border-sky-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Recorded Duration</span>
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black text-white">{summary.totalDuration}</span>
            <span className="text-xs text-slate-400 ml-2 font-medium">minutes</span>
          </div>
          <div className="mt-2 text-xs text-sky-400 font-medium">
            ≈ {(summary.totalDuration / 60).toFixed(1)} total hours
          </div>
        </div>

        <div className="bg-[#1E293B] p-5 rounded-2xl border border-[#334155]/80 shadow-lg relative overflow-hidden group hover:border-amber-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Goals</span>
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Target className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black text-white">{summary.activeGoalsCount}</span>
            <span className="text-xs text-slate-400 ml-2 font-medium">in progress</span>
          </div>
          <div className="mt-2 text-xs text-amber-400 font-medium">
            {summary.pausedGoalsCount} paused
          </div>
        </div>

        <div className="bg-[#1E293B] p-5 rounded-2xl border border-[#334155]/80 shadow-lg relative overflow-hidden group hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Completed Goals</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black text-white">{summary.completedGoalsCount}</span>
            <span className="text-xs text-slate-400 ml-2 font-medium">achieved</span>
          </div>
          <div className="mt-2 text-xs text-emerald-400 font-medium">
            Targets accomplished
          </div>
        </div>
      </div>

      {/* Charts Section: Weekly Activity Bar & Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Minutes Bar Chart */}
        <div className="lg:col-span-2 bg-[#1E293B] p-6 rounded-2xl border border-[#334155]/80 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-white">Weekly Activity (Minutes)</h3>
              <p className="text-xs text-slate-400">Workout duration over the last 7 calendar days</p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              Last 7 Days
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivity}>
                <XAxis dataKey="day" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} unit="m" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    color: '#F8FAFC',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="minutes" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution Donut */}
        <div className="bg-[#1E293B] p-6 rounded-2xl border border-[#334155]/80 shadow-lg flex flex-col">
          <div className="mb-4">
            <h3 className="text-base font-bold text-white">Exercise Categories</h3>
            <p className="text-xs text-slate-400">Total duration distribution</p>
          </div>

          <div className="h-52 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution.filter((c) => c.value > 0)}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={CATEGORY_COLORS[entry.name] || '#10B981'}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    color: '#F8FAFC',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-800 text-xs">
            {categoryDistribution.map((cat) => (
              <div key={cat.name} className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: CATEGORY_COLORS[cat.name] }}
                />
                <span className="text-slate-300 truncate">{cat.name}:</span>
                <span className="font-semibold text-white ml-auto">{cat.value}m</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Recent Workouts & Active Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Workouts */}
        <div className="bg-[#1E293B] p-6 rounded-2xl border border-[#334155]/80 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Recent Workouts</h3>
              <p className="text-xs text-slate-400">Latest completed exercise sessions</p>
            </div>
            <Link
              to="/workouts"
              className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentWorkouts.length === 0 ? (
            <div className="text-center py-10 bg-slate-900/40 rounded-xl border border-slate-800/80">
              <Dumbbell className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-300">No workout records yet</p>
              <p className="text-xs text-slate-400 mt-1">Start by logging your first completed session.</p>
              <Link
                to="/workouts/new"
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log Now</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentWorkouts.map((w) => (
                <div
                  key={w._id}
                  className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                      <Flame className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-snug">
                        {w.exercise_id?.name || 'Workout Session'}
                      </p>
                      <p className="text-xs text-slate-400">
                        {w.exercise_id?.category || 'General'} • {new Date(w.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-extrabold text-emerald-400">{w.duration}m</span>
                    {w.notes && (
                      <p className="text-[11px] text-slate-400 truncate max-w-[120px]">{w.notes}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Goals */}
        <div className="bg-[#1E293B] p-6 rounded-2xl border border-[#334155]/80 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Active Goals</h3>
              <p className="text-xs text-slate-400">Current targets being pursued</p>
            </div>
            <Link
              to="/goals"
              className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1"
            >
              <span>Manage Goals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {activeGoals.length === 0 ? (
            <div className="text-center py-10 bg-slate-900/40 rounded-xl border border-slate-800/80">
              <Target className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-300">No active goals</p>
              <p className="text-xs text-slate-400 mt-1">Set a new activity milestone to stay motivated.</p>
              <Link
                to="/goals"
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 bg-sky-500 text-slate-950 font-bold text-xs rounded-xl"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create Goal</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {activeGoals.map((g) => (
                <div
                  key={g._id}
                  className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                      <Target className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{g.target}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Started: {new Date(g.start_date).toLocaleDateString()}
                      </p>
                      {g.notes && <p className="text-xs text-slate-400 mt-1 italic">{g.notes}</p>}
                    </div>
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                    Active
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
