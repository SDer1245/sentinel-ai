'use client';

import React from 'react';
import { MOCK_LIVE_FEED } from '@/lib/mockData';
import { Badge } from '@/components/ui/Badge';
import { ShieldCheck, Zap, Activity } from 'lucide-react';

export const LiveAttackStream: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          Live Neutralized Telemetry Stream
        </h4>
        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
          Sync Speed: 1.2s
        </span>
      </div>

      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {MOCK_LIVE_FEED.map((item) => (
          <div
            key={item.id}
            className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between text-xs font-mono"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-cyan-400 font-bold">{item.id}</span>
                <span className="text-slate-400">• {item.timestamp}</span>
                <span className="text-slate-200 font-semibold">{item.region}</span>
              </div>
              <p className="text-slate-300 font-sans text-xs">{item.categoryLabel}</p>
            </div>

            <div className="text-right space-y-1">
              <span className="text-emerald-400 font-bold">{item.preventedAmount}</span>
              <div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px]">
                  {item.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
