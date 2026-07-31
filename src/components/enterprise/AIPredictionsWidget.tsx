'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { AI_PREDICTION_MODELS } from '@/lib/enterpriseAnalyticsData';
import { Sparkles, Cpu, ShieldAlert, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const AIPredictionsWidget: React.FC = () => {
  return (
    <GlassCard variant="glow" className="p-6 space-y-6 border-indigo-500/30">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">AI PREDICTIVE THREAT FORECAST (Q3/Q4 2026)</h3>
        </div>
        <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/30">
          Predictive Accuracy: 96.4%
        </span>
      </div>

      <div className="space-y-4">
        {AI_PREDICTION_MODELS.map((p, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span className="font-bold text-white text-sm">{p.vectorName}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-rose-400 font-bold bg-rose-950 px-2 py-0.5 rounded border border-rose-500/40">
                  {p.projectedGrowth}
                </span>
                <Badge severity={p.riskLevel} />
              </div>
            </div>
            <p className="text-slate-300 font-sans leading-relaxed text-xs pt-1">{p.summary}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
