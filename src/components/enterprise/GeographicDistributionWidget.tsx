'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GEOGRAPHIC_STATE_RISK } from '@/lib/enterpriseAnalyticsData';
import { MapPin, ShieldAlert, Radio } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const GeographicDistributionWidget: React.FC = () => {
  return (
    <GlassCard variant="default" className="p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-rose-400" />
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">REGIONAL GEOGRAPHIC THREAT BREAKDOWN</h3>
        </div>
        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
          28 Indian States Monitored
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GEOGRAPHIC_STATE_RISK.map((g, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs font-mono hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-sm">{g.state}</span>
              <span className="text-rose-400 font-bold">Risk: {g.riskScore}/100</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Active Cybercrime Nodes:</span>
              <strong className="text-cyan-300 font-bold">{g.activeNodes} Nodes</strong>
            </div>
            <div className="pt-1 text-[11px] text-slate-300">
              Primary Vector: <span className="text-amber-300 font-semibold">{g.primaryThreat}</span>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
