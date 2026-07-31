'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { THREAT_CATEGORIES_SHARE } from '@/lib/enterpriseAnalyticsData';
import { PieChart, QrCode, Mic, FileCode2, MessageSquareText } from 'lucide-react';

export const ThreatCategoryPieChart: React.FC = () => {
  return (
    <GlassCard variant="default" className="p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <PieChart className="w-5 h-5 text-indigo-400" />
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">THREAT CATEGORY DISTRIBUTION</h3>
        </div>
        <span className="text-[11px] font-mono text-slate-400">Total Analyzed: 4.85M</span>
      </div>

      {/* Progress Bar Stack Visualizer */}
      <div className="space-y-4">
        <div className="w-full h-5 bg-slate-950 rounded-full flex overflow-hidden p-0.5 border border-slate-800 shadow-inner">
          {THREAT_CATEGORIES_SHARE.map((item, i) => (
            <div
              key={i}
              style={{ width: `${item.sharePercentage}%` }}
              className={`h-full ${item.color} first:rounded-l-full last:rounded-r-full shadow-[0_0_10px_rgba(6,182,212,0.3)]`}
            />
          ))}
        </div>

        {/* Legend Grid */}
        <div className="space-y-2.5 pt-2">
          {THREAT_CATEGORIES_SHARE.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
              <div className="flex items-center gap-2.5">
                <span className={`w-3 h-3 rounded-full ${item.color}`} />
                <span className="text-slate-200 font-semibold">{item.category}</span>
              </div>
              <div className="text-right">
                <span className="font-bold text-white font-mono">{item.sharePercentage}%</span>
                <span className="text-[10px] text-slate-500 font-mono block">({item.interceptCount.toLocaleString()} Scams)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
};
