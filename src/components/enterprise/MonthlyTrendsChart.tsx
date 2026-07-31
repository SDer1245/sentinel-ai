'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { MONTHLY_TRENDS_DATA } from '@/lib/enterpriseAnalyticsData';
import { TrendingUp, BarChart3, IndianRupee, ShieldCheck } from 'lucide-react';

export const MonthlyTrendsChart: React.FC = () => {
  const maxVolume = 1000000;

  return (
    <GlassCard variant="glow" className="p-6 space-y-6 border-cyan-500/30">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">MONTHLY FRAUD VOLUME & PREVENTED CAPITAL TRENDS</h3>
          </div>
          <p className="text-xs text-slate-400 font-mono mt-0.5">Historical Telemetry Aggregation (Jan 2026 – Jul 2026)</p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Cumulative Saved: ₹ 863+ Crore</span>
        </div>
      </div>

      {/* Vector Bar & Area Chart Visualizer */}
      <div className="space-y-3">
        <div className="h-56 flex items-end justify-between gap-3 pt-8 px-2 border-b border-slate-800">
          {MONTHLY_TRENDS_DATA.map((d, idx) => {
            const heightPercent = ((d.attempts / maxVolume) * 100).toFixed(0);
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                {/* Tooltip on hover */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-700 p-2 rounded text-[10px] font-mono text-cyan-300 whitespace-nowrap shadow-2xl z-20">
                  <span className="font-bold text-white block">{d.month}</span>
                  <span>{d.attempts.toLocaleString()} Attempts</span>
                  <span className="text-emerald-400 font-bold block">{d.preventedCapitalINR} Saved</span>
                </div>

                <div
                  style={{ height: `${heightPercent}%` }}
                  className="w-full rounded-t-lg bg-gradient-to-t from-cyan-600/40 via-cyan-500 to-cyan-300 group-hover:to-cyan-200 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] relative"
                >
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono text-emerald-300 font-bold hidden sm:inline">
                    {d.preventedCapitalINR}
                  </span>
                </div>

                <span className="text-[11px] font-mono text-slate-400">{d.month.split(' ')[0]}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Summary Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 font-mono text-xs">
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-slate-400 text-[10px]">7-Month Total Interceptions</span>
          <p className="text-base font-bold text-white mt-0.5">5.06 Million Scams</p>
        </div>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-slate-400 text-[10px]">Avg Monthly Capital Saved</span>
          <p className="text-base font-bold text-emerald-400 mt-0.5">₹ 123.2 Crore</p>
        </div>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-slate-400 text-[10px]">Attack Growth Rate</span>
          <p className="text-base font-bold text-rose-400 mt-0.5">+64.8% YoY</p>
        </div>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-slate-400 text-[10px]">Neural Neutralization Rate</span>
          <p className="text-base font-bold text-cyan-400 mt-0.5">99.98% SLA</p>
        </div>
      </div>

    </GlassCard>
  );
};
