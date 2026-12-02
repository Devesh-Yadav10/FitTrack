import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import {
  Sparkles,
  ShieldCheck,
  Flame,
  ArrowRight,
  Info,
  Clock,
  Heart,
  Compass,
} from 'lucide-react';

export const RecommendationsPage = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [disclaimer, setDisclaimer] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecs = async () => {
      try {
        setLoading(true);
        const res = await api.get('/recommendations');
        if (res.data.success) {
          setRecommendations(res.data.recommendations);
          setDisclaimer(res.data.disclaimer);
        }
      } catch (err) {
        console.error('Failed to load recommendations:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecs();
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Rule-Based Suggestion Engine</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Goal-Aligned Recommendations
        </h2>
        <p className="text-sm text-slate-400 mt-1 max-w-2xl">
          Exercise suggestions derived deterministically from your stated activity preferences, current active goals, and recent workout category distribution.
        </p>
      </div>

      {/* Non-Clinical Safety Disclaimer Notice */}
      <div className="bg-[#1E293B]/70 p-5 rounded-2xl border border-sky-500/30 flex items-start gap-4">
        <ShieldCheck className="w-6 h-6 text-sky-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 leading-relaxed">
          <span className="font-bold text-white block mb-0.5">Safety & Well-being Notice</span>
          {disclaimer ||
            'FitTrack provides general activity suggestions strictly for organization. It does not provide medical diagnosis, dietary prescription, or clinical guidance. Always listen to your body and adjust intensity comfortably.'}
        </div>
      </div>

      {/* Recommendations Cards */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mx-auto mb-2" />
          <p className="text-xs text-slate-400 font-medium">Analyzing goals and activity balance...</p>
        </div>
      ) : recommendations.length === 0 ? (
        <div className="text-center py-16 bg-[#1E293B]/60 rounded-2xl border border-slate-800">
          <Compass className="w-10 h-10 text-slate-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white">No suggestions right now</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Log some workouts and create a goal to help the recommendation engine suggest relevant activities.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {recommendations.map((rec, idx) => (
            <div
              key={idx}
              className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]/80 shadow-lg flex flex-col justify-between hover:border-emerald-500/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      rec.badge === 'Goal-Aligned'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                    }`}
                  >
                    {rec.badge}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {rec.exercise?.category} • {rec.exercise?.difficulty}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{rec.exercise?.name}</h3>

                {/* Reason Callout */}
                <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs text-emerald-300/90 mb-3 flex items-start gap-2">
                  <Info className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                  <p className="leading-relaxed">{rec.reason}</p>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 mb-4">
                  {rec.exercise?.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium">
                  Muscle Focus: <strong className="text-slate-200">{rec.exercise?.muscle_group}</strong>
                </span>
                <Link
                  to={`/workouts/new?exerciseId=${rec.exercise?._id}`}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 flex items-center gap-1.5 transition-all hover:scale-105"
                >
                  <span>Select & Log</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
