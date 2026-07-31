'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { ShieldCheck, Zap, Lock, Cpu, Activity } from 'lucide-react';

export const SecurityScoreWidget: React.FC = () => {
  const score = 98.4;
  const categories = [
    { label: 'UPI VPA Spoof Shield', score: 99.2, status: 'EXCELLENT', color: 'text-emerald-400' },
    { label: 'Acoustic Deepfake Defense', score: 97.8, status: 'OPTIMAL', color: 'text-cyan-400' },
    { label: 'Phishing APK Trojan Audit', score: 98.6, status: 'EXCELLENT', color: 'text-emerald-400' },
    { label: 'Behavioral Anomaly GNN', score: 98.0, status: 'OPTIMAL', color: 'text-indigo-400' },
  ];

  return (
    <GlassCard variant="glow" className="p-6 border-cyan-500/30 flex flex-col justify-between">
      
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">OVERALL SECURITY SCORE</h3>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
          HEALTH: OPTIMAL
        </span>
      </div>

      <div className="my-6 flex flex-col sm:flex-row items-center justify-around gap-6">
        
        {/* Radial Score Gauge Visual */}
        <div className="relative w-36 h-36 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              className="stroke-slate-800"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              className="stroke-cyan-400 transition-all duration-1000 ease-out"
              strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 40}`}
              strokeDashoffset={`${2 * Math.PI * 40 * (1 - score / 100)}`}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-extrabold font-mono text-white">{score}</span>
            <span className="text-[10px] font-mono text-cyan-400 font-semibold">/ 100 SHIELD</span>
          </div>
        </div>

        {/* Sub-Score Category Breakdown */}
        <div className="space-y-3 w-full sm:w-auto flex-1">
          {categories.map((cat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">{cat.label}</span>
                <span className={`font-bold ${cat.color}`}>{cat.score}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${cat.color.replace('text-', 'bg-')}`}
                  style={{ width: `${cat.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>

      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
        <span>Last AI Model Sync: 12 seconds ago</span>
        <span className="text-cyan-400">Sub-15ms Latency</span>
      </div>

    </GlassCard>
  );
};
