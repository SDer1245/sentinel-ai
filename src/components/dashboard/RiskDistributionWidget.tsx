'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { PieChart, QrCode, Mic, FileCode2, MessageSquareText } from 'lucide-react';

export const RiskDistributionWidget: React.FC = () => {
  const distribution = [
    { label: 'UPI Collect & Soundbox Spoof', percentage: 42, color: 'bg-cyan-400', icon: <QrCode className="w-3.5 h-3.5 text-cyan-400" /> },
    { label: 'Digital Arrest Police Extortion', percentage: 28, color: 'bg-rose-400', icon: <Mic className="w-3.5 h-3.5 text-rose-400" /> },
    { label: 'AI Voice Cloning Kin Deepfakes', percentage: 18, color: 'bg-indigo-400', icon: <Mic className="w-3.5 h-3.5 text-indigo-400" /> },
    { label: 'Malicious APK & Banking Trojans', percentage: 12, color: 'bg-amber-400', icon: <FileCode2 className="w-3.5 h-3.5 text-amber-400" /> },
  ];

  return (
    <GlassCard variant="default" className="p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <PieChart className="w-5 h-5 text-indigo-400" />
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">ATTACK VECTOR DISTRIBUTION</h3>
        </div>
        <span className="text-[11px] font-mono text-slate-400">Total Scams: 4.85M</span>
      </div>

      {/* Progress Bar Stack Visual */}
      <div className="space-y-4">
        <div className="w-full h-4 bg-slate-950 rounded-full flex overflow-hidden p-0.5 border border-slate-800">
          {distribution.map((item, i) => (
            <div
              key={i}
              style={{ width: `${item.percentage}%` }}
              className={`h-full ${item.color} first:rounded-l-full last:rounded-r-full`}
            />
          ))}
        </div>

        {/* Legend List */}
        <div className="space-y-3 pt-2">
          {distribution.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
              <div className="flex items-center gap-2.5">
                <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                <span className="text-slate-300">{item.label}</span>
              </div>
              <span className="font-bold text-white">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
};
