import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import {
  History,
  Search,
  Filter,
  Trash2,
  Edit2,
  Calendar,
  Clock,
  Plus,
  Flame,
  AlertTriangle,
  ArrowUpDown,
} from 'lucide-react';

export const WorkoutHistoryPage = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('newest');
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { addToast } = useToast();

  const fetchWorkouts = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (search.trim()) params.search = search.trim();
      if (sortOption) params.sort = sortOption;

      const res = await api.get('/workouts', { params });
      if (res.data.success) {
        setWorkouts(res.data.workouts);
      }
    } catch (err) {
      console.error('Failed to load workouts:', err);
      addToast('Could not load workout history.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchWorkouts();
    }, 250);
    return () => clearTimeout(timer);
  }, [search, selectedCategory, sortOption]);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      setDeleting(true);
      const res = await api.delete(`/workouts/${deleteId}`);
      if (res.data.success) {
        addToast('Workout log removed from your history.', 'success');
        setDeleteId(null);
        fetchWorkouts();
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to delete workout.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Workout History
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Chronological records of all completed sessions, durations, and notes.
          </p>
        </div>
        <Link
          to="/workouts/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Log New Workout</span>
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="bg-[#1E293B] p-4 sm:p-5 rounded-2xl border border-[#334155]/80 shadow-lg flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes or exercise..."
            className="w-full pl-10 pr-4 py-2 bg-[#111827] border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-semibold">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#111827] border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none focus:border-emerald-500"
            >
              <option value="All">All Categories</option>
              <option value="Cardio">Cardio</option>
              <option value="Strength">Strength</option>
              <option value="Flexibility">Flexibility</option>
              <option value="Core">Core</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-semibold">Sort:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="bg-[#111827] border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none focus:border-emerald-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="duration_desc">Longest Duration</option>
              <option value="duration_asc">Shortest Duration</option>
            </select>
          </div>
        </div>
      </div>

      {/* Workout Table / Cards */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mx-auto mb-2" />
          <p className="text-xs text-slate-400 font-medium">Loading workout history...</p>
        </div>
      ) : workouts.length === 0 ? (
        <div className="text-center py-16 bg-[#1E293B]/60 rounded-2xl border border-slate-800">
          <History className="w-10 h-10 text-slate-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white">No workout records found</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Log your daily activities to build a reliable training history and track fitness milestones.
          </p>
          <Link
            to="/workouts/new"
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log First Workout</span>
          </Link>
        </div>
      ) : (
        <div className="bg-[#1E293B] rounded-2xl border border-[#334155]/80 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/60 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-4 sm:px-6">Date</th>
                  <th className="py-3.5 px-4">Exercise</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Duration</th>
                  <th className="py-3.5 px-4">Sets / Reps</th>
                  <th className="py-3.5 px-4">Notes</th>
                  <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-sm">
                {workouts.map((w) => (
                  <tr key={w._id} className="hover:bg-slate-800/40 transition-colors group">
                    <td className="py-3.5 px-4 sm:px-6 font-medium text-slate-200 whitespace-nowrap">
                      {new Date(w.date).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-white whitespace-nowrap">
                      {w.exercise_id?.name || 'Workout Session'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {w.exercise_id?.category || 'General'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-emerald-400 whitespace-nowrap">
                      {w.duration} mins
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-300 whitespace-nowrap">
                      {w.sets || w.repetitions ? `${w.sets || '-'} sets × ${w.repetitions || '-'} reps` : '-'}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-400 max-w-xs truncate">
                      {w.notes || '—'}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setDeleteId(w._id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          title="Delete Workout"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#1E293B] max-w-sm w-full rounded-2xl border border-slate-700 p-6 shadow-2xl text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mx-auto mb-3">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Delete Workout Log?</h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              This action will permanently delete this session from your database history and recalculate your overall progress metrics.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-5 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs shadow-lg shadow-rose-500/20 disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
