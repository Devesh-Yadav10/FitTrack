import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import {
  Dumbbell,
  Calendar,
  Clock,
  FileText,
  Layers,
  Save,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';

export const WorkoutLogPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [exercises, setExercises] = useState([]);
  const [selectedExerciseId, setSelectedExerciseId] = useState(searchParams.get('exerciseId') || '');
  const [duration, setDuration] = useState('30');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [sets, setSets] = useState('');
  const [repetitions, setRepetitions] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const res = await api.get('/exercises');
        if (res.data.success) {
          setExercises(res.data.exercises);
          if (!selectedExerciseId && res.data.exercises.length > 0) {
            setSelectedExerciseId(res.data.exercises[0]._id);
          }
        }
      } catch (err) {
        console.error('Failed to load exercise list:', err);
      }
    };
    fetchExercises();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedExerciseId) {
      addToast('Please select an exercise from the list.', 'error');
      return;
    }

    const durationNum = Number(duration);
    if (!durationNum || durationNum <= 0) {
      addToast('Duration must be a positive number greater than 0 minutes.', 'error');
      return;
    }

    if (new Date(date) > new Date()) {
      addToast('Workout date cannot be set in the future.', 'error');
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        exercise_id: selectedExerciseId,
        duration: durationNum,
        date,
        notes: notes.trim(),
        sets: sets ? Number(sets) : null,
        repetitions: repetitions ? Number(repetitions) : null,
      };

      const res = await api.post('/workouts', payload);
      if (res.data.success) {
        addToast('Workout successfully saved and recorded to database!', 'success');
        navigate('/workouts');
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to record workout session.';
      addToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const currentExercise = exercises.find((e) => e._id === selectedExerciseId);

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Previous Screen</span>
      </button>

      <div className="bg-[#1E293B] p-6 sm:p-8 rounded-2xl border border-[#334155]/80 shadow-2xl">
        <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Dumbbell className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Log Completed Workout
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Record activity session to update your personal workout history and progress metrics.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* Exercise Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Select Exercise <span className="text-rose-400">*</span>
            </label>
            <select
              value={selectedExerciseId}
              onChange={(e) => setSelectedExerciseId(e.target.value)}
              required
              className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="" disabled>-- Choose an exercise --</option>
              {exercises.map((ex) => (
                <option key={ex._id} value={ex._id}>
                  {ex.name} ({ex.category} • {ex.difficulty})
                </option>
              ))}
            </select>
            {currentExercise && (
              <p className="text-xs text-emerald-400/90 mt-1.5">
                Target: {currentExercise.muscle_group} • {currentExercise.category}
              </p>
            )}
          </div>

          {/* Duration & Date Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Duration (Minutes) <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="number"
                  min="1"
                  max="720"
                  required
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#111827] border border-slate-700 rounded-xl text-sm font-medium text-slate-100 focus:outline-none focus:border-emerald-500"
                  placeholder="30"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Workout Date <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="date"
                  required
                  max={new Date().toISOString().split('T')[0]}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#111827] border border-slate-700 rounded-xl text-sm font-medium text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Optional Sets & Repetitions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Sets (Optional)
              </label>
              <input
                type="number"
                min="1"
                max="50"
                value={sets}
                onChange={(e) => setSets(e.target.value)}
                placeholder="e.g. 3"
                className="w-full px-4 py-2 bg-[#111827] border border-slate-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Reps per Set (Optional)
              </label>
              <input
                type="number"
                min="1"
                max="200"
                value={repetitions}
                onChange={(e) => setRepetitions(e.target.value)}
                placeholder="e.g. 12"
                className="w-full px-4 py-2 bg-[#111827] border border-slate-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Optional Session Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Session Notes & Reflection (Optional)
            </label>
            <textarea
              rows="3"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Felt energetic, focused on strict posture and steady breathing..."
              className="w-full p-3 bg-[#111827] border border-slate-700 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Submit Action */}
          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/workouts')}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all hover:scale-105 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{submitting ? 'Saving Session...' : 'Save Workout Log'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
