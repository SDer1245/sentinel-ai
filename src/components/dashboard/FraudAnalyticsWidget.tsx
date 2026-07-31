'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { TrendingUp, BarChart3, IndianRupee, Activity } from 'lucide-react';

export const FraudAnalyticsWidget: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('7d');

  const weeklyData = [
    { day: 'Mon', attempts: 1420, intercepted: '₹ 1.2 Cr', height: '65%' },
    { day: 'Tue', attempts: 1890, intercepted: '₹ 1.8 Cr', height: '85%' },
    { day: 'Wed', attempts: 1250, intercepted: '₹ 0.9 Cr', height: '55%' },
    { day: 'Thu', attempts: 2100, intercepted: '₹ 2.4 Cr', height: '95%' },
    { day: 'Fri', attempts: 1750, intercepted: '₹ 1.5 Cr', height: '78%' },
    { day: 'Sat', attempts: 2450, intercepted: '₹ 3.1 Cr', height: '100%' },
    { day: 'Sun', attempts: 1600, intercepted: '₹ 1.3 Cr', height: '70%' },
  ];

  return (
    <GlassCard variant="default" className="p-6 space-y-6">
      
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-cyan-400" />
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">INTERCEPTED FRAUD ANALYTICS</h3>
        </div>

        <div className="flex gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
          {(['7d', '30d', '90d'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                timeframe === t ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40' : 'text-slate-400 hover:text-white'
              }`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Bar Chart Representation */}
      <div className="space-y-2">
        <div className="h-48 flex items-end justify-between gap-3 pt-6 px-2 border-b border-slate-800/80">
          {weeklyData.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
              {/* Tooltip on hover */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-700 px-2 py-1 rounded text-[10px] font-mono text-cyan-300 whitespace-nowrap shadow-xl">
                {d.attempts} Scams ({d.intercepted})
              </div>
              <div
                style={{ height: d.height }}
                className="w-full rounded-t-lg bg-gradient-to-t from-cyan-600/40 to-cyan-400 group-hover:to-cyan-300 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
              />
              <span className="text-[11px] font-mono text-slate-400">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Summary Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-[10px] font-mono text-slate-400">Total Interceptions</span>
          <p className="text-base font-bold font-mono text-white mt-0.5">12,460 Scams</p>
        </div>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-[10px] font-mono text-slate-400">Capital Protected</span>
          <p className="text-base font-bold font-mono text-emerald-400 mt-0.5">₹ 12.2 Crore</p>
        </div>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 col-span-2 sm:col-span-1">
          <span className="text-[10px] font-mono text-slate-400">Peak Attack Window</span>
          <p className="text-base font-bold font-mono text-amber-400 mt-0.5">14:00 - 18:00 IST</p>
        </div>
      </div>

    </GlassCard>
  );
};
