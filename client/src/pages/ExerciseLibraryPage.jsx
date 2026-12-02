import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import {
  Flame,
  Search,
  Filter,
  Info,
  Clock,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Dumbbell,
} from 'lucide-react';

const CATEGORIES = ['All', 'Cardio', 'Strength', 'Flexibility', 'Core'];
const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const ExerciseLibraryPage = () => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedExercise, setSelectedExercise] = useState(null); // For modal preview

  const fetchExercises = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (selectedDifficulty !== 'All') params.difficulty = selectedDifficulty;
      if (search.trim()) params.search = search.trim();

      const res = await api.get('/exercises', { params });
      if (res.data.success) {
        setExercises(res.data.exercises);
      }
    } catch (err) {
      console.error('Failed to fetch exercises:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchExercises();
    }, 300);
    return () => clearTimeout(timer);
  }, [search, selectedCategory, selectedDifficulty]);

  const handleClearFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Exercise Library
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Browse 24+ structured exercises categorized by movement focus, target muscles, and difficulty.
          </p>
        </div>
        <Link
          to="/workouts/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20"
        >
          <Dumbbell className="w-4 h-4" />
          <span>Log a Workout</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#1E293B] p-4 sm:p-5 rounded-2xl border border-[#334155]/80 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search exercise by name or muscle group (e.g. Squat, Core, Push)..."
              className="w-full pl-11 pr-4 py-2.5 bg-[#111827] border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
          {(search || selectedCategory !== 'All' || selectedDifficulty !== 'All') && (
            <button
              onClick={handleClearFilters}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Category Pills & Difficulty Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-400 mr-2">Category:</span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-slate-950 shadow-sm'
                    : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">Difficulty:</span>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="bg-[#111827] border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none focus:border-emerald-500"
            >
              {DIFFICULTIES.map((diff) => (
                <option key={diff} value={diff}>
                  {diff}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Exercise Cards Grid */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mx-auto mb-2" />
          <p className="text-xs text-slate-400 font-medium">Filtering exercise catalog...</p>
        </div>
      ) : exercises.length === 0 ? (
        <div className="text-center py-16 bg-[#1E293B]/60 rounded-2xl border border-slate-800">
          <Flame className="w-10 h-10 text-slate-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white">No exercises found</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Try adjusting your search query or clear the selected filters to view available exercises.
          </p>
          <button
            onClick={handleClearFilters}
            className="mt-4 px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {exercises.map((ex) => (
            <div
              key={ex._id}
              className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155]/80 shadow-lg flex flex-col justify-between hover:border-emerald-500/50 transition-all hover:translate-y-[-2px]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      ex.category === 'Cardio'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : ex.category === 'Strength'
                        ? 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                        : ex.category === 'Flexibility'
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                        : 'bg-purple-500/10 text-purple-400 border-purple-500/30'
                    }`}
                  >
                    {ex.category}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                      ex.difficulty === 'Beginner'
                        ? 'bg-emerald-950/60 text-emerald-300'
                        : ex.difficulty === 'Intermediate'
                        ? 'bg-sky-950/60 text-sky-300'
                        : 'bg-rose-950/60 text-rose-300'
                    }`}
                  >
                    {ex.difficulty}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1.5">{ex.name}</h3>
                <p className="text-xs font-semibold text-slate-400 mb-2">
                  Target: <span className="text-slate-300">{ex.muscle_group}</span>
                </p>
                <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mb-4">
                  {ex.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => setSelectedExercise(ex)}
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>
                <Link
                  to={`/workouts/new?exerciseId=${ex._id}`}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-bold transition-colors flex items-center gap-1"
                >
                  <span>Select</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Details Modal */}
      {selectedExercise && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#1E293B] max-w-lg w-full rounded-2xl border border-slate-700 p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {selectedExercise.category} • {selectedExercise.difficulty}
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">{selectedExercise.name}</h3>
                <p className="text-xs text-slate-400 font-medium">Primary Focus: {selectedExercise.muscle_group}</p>
              </div>
              <button
                onClick={() => setSelectedExercise(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-300">
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-1">
                  Description
                </h4>
                <p className="leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
                  {selectedExercise.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-1 flex items-center gap-1.5 text-amber-400">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Safety & Form Guidance</span>
                </h4>
                <p className="leading-relaxed bg-amber-500/10 p-3.5 rounded-xl border border-amber-500/20 text-slate-200">
                  {selectedExercise.safety_information}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Suggested baseline duration: {selectedExercise.default_duration} minutes</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end gap-3">
              <button
                onClick={() => setSelectedExercise(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs hover:bg-slate-700"
              >
                Close
              </button>
              <Link
                to={`/workouts/new?exerciseId=${selectedExercise._id}`}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs"
              >
                Log This Workout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
