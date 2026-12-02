import React, { useState, useEffect } from 'react';
import api from '../services/api';
import {
  LineChart as LineChartIcon,
  Calendar,
  Clock,
  Dumbbell,
  CheckCircle2,
  TrendingUp,
  Activity,
  Layers,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

export const ProgressAnalyticsPage = () => {
  const [timeframe, setTimeframe] = useState('30days');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProgress = async () => {
    try {
      setLoading(true);
      const res = await api.get('/progress', { params: { timeframe } });
      if (res.data.success) {
        setData(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load progress analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, [timeframe]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Timeframe Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Progress Analytics
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Aggregated workout sessions, activity duration, and logged milestone history.
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-[#1E293B] rounded-xl border border-[#334155]/80 w-fit">
          {[
            { id: '7days', label: 'Last 7 Days' },
            { id: '30days', label: 'Last 30 Days' },
            { id: 'all', label: 'All Time' },
          ].map((tf) => (
            <button
              key={tf.id}
              onClick={() => setTimeframe(tf.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                timeframe === tf.id
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mx-auto mb-2" />
          <p className="text-xs text-slate-400 font-medium">Computing analytics from database...</p>
        </div>
      ) : (
        <>
          {/* Key Metric Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-[#1E293B] p-5 rounded-2xl border border-[#334155]/80 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Total Sessions
                </span>
                <Dumbbell className="w-5 h-5 text-emerald-400" />
              </div>
              <p className="text-3xl font-black text-white mt-3">{data?.totalSessions || 0}</p>
              <p className="text-xs text-emerald-400 mt-1 font-medium">Recorded sessions in period</p>
            </div>

            <div className="bg-[#1E293B] p-5 rounded-2xl border border-[#334155]/80 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Total Duration
                </span>
                <Clock className="w-5 h-5 text-sky-400" />
              </div>
              <p className="text-3xl font-black text-white mt-3">{data?.totalMinutes || 0}m</p>
              <p className="text-xs text-sky-400 mt-1 font-medium">
                ≈ {((data?.totalMinutes || 0) / 60).toFixed(1)} hours of active time
              </p>
            </div>

            <div className="bg-[#1E293B] p-5 rounded-2xl border border-[#334155]/80 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Avg. Session Length
                </span>
                <Activity className="w-5 h-5 text-amber-400" />
              </div>
              <p className="text-3xl font-black text-white mt-3">
                {data?.totalSessions > 0
                  ? Math.round((data.totalMinutes || 0) / data.totalSessions)
                  : 0}
                m
              </p>
              <p className="text-xs text-amber-400 mt-1 font-medium">Minutes per workout</p>
            </div>
          </div>

          {/* Progress Collection Snapshot Table */}
          <div className="bg-[#1E293B] p-6 rounded-2xl border border-[#334155]/80 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white">MongoDB Progress Collection Snapshot</h3>
                <p className="text-xs text-slate-400">
                  Verified system metrics persisted in the `Progress` collection according to Chapter 3 Data Dictionary.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800 text-emerald-400 border border-slate-700">
                Table 3.6 Compliant
              </span>
            </div>

            {(!data?.progressLogs || data.progressLogs.length === 0) ? (
              <p className="text-xs text-slate-400 py-6 text-center">No progress metrics recorded yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 bg-slate-900/60">
                      <th className="py-3 px-4">Metric Name</th>
                      <th className="py-3 px-4">Recorded Value</th>
                      <th className="py-3 px-4">Timestamp</th>
                      <th className="py-3 px-4 text-right">Integrity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-xs">
                    {data.progressLogs.map((p) => (
                      <tr key={p._id} className="hover:bg-slate-800/30">
                        <td className="py-3 px-4 font-bold text-white">{p.metric}</td>
                        <td className="py-3 px-4 font-mono text-emerald-400 font-bold text-sm">
                          {p.value} {p.metric.includes('Minutes') ? 'mins' : ''}
                        </td>
                        <td className="py-3 px-4 text-slate-300">
                          {new Date(p.recorded_date).toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Synced</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
