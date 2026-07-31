'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { REGIONAL_RISK_MAP } from '@/lib/mockData';
import { LiveAttackStream } from '@/components/radar/LiveAttackStream';
import { Radio, AlertOctagon, MapPin, ShieldAlert, Layers } from 'lucide-react';

export const ThreatRadar: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState(REGIONAL_RISK_MAP[0]);

  return (
    <section id="threat-radar" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-mono">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>Sub-Second Regional Incident Surveillance</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          National <span className="gradient-text-shield">Cyber Threat Radar</span>
        </h2>
        <p className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base">
          SentinelAI aggregates anonymized fraud telemetry across 28 Indian states to identify emerging scam hotbeds before wide dissemination.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Radar Map Representation */}
        <GlassCard variant="default" className="lg:col-span-7 relative min-h-[440px] flex flex-col justify-between overflow-hidden">
          
          {/* Radar Header */}
          <div className="flex items-center justify-between z-10 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
              <h3 className="text-base font-bold text-white font-mono">INDIA REGIONAL THREAT GRID</h3>
            </div>
            <span className="text-xs font-mono text-slate-400">Model: GNN-Mule-V2</span>
          </div>

          {/* India Regional Interactive Map Visualizer */}
          <div className="relative my-8 h-[300px] w-full rounded-xl bg-slate-950/80 border border-slate-800/80 overflow-hidden flex items-center justify-center">
            
            {/* Concentric Radar Rings */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
              <div className="w-[120px] h-[120px] rounded-full border border-cyan-400 animate-ping" />
              <div className="w-[220px] h-[220px] rounded-full border border-slate-600" />
              <div className="w-[300px] h-[300px] rounded-full border border-slate-700" />
            </div>

            {/* Sweep Beam Animation */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-gradient-to-tr from-cyan-500/10 via-transparent to-transparent animate-spin duration-[8s] pointer-events-none" />

            {/* Map Regional Pins */}
            {REGIONAL_RISK_MAP.map((r, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedRegion(r)}
                style={{ top: `${r.coordinates.y}%`, left: `${r.coordinates.x}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full transition-all group cursor-pointer ${
                  selectedRegion.region === r.region
                    ? 'bg-rose-500/30 ring-4 ring-rose-500/50 scale-125 z-20'
                    : 'bg-slate-800 hover:bg-slate-700 z-10'
                }`}
              >
                <MapPin className={`w-4 h-4 ${r.riskLevel === 'CRITICAL' ? 'text-rose-400' : 'text-amber-400'}`} />
                <span className="absolute left-6 top-0 hidden group-hover:block whitespace-nowrap bg-slate-900 border border-slate-700 px-2 py-1 rounded text-[10px] font-mono text-white z-30 shadow-xl">
                  {r.region} ({r.activeIncidents} active)
                </span>
              </button>
            ))}
          </div>

          {/* Selected Region Detailed Card */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Badge severity={selectedRegion.riskLevel} />
                <span className="text-sm font-bold text-white font-mono">{selectedRegion.region}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Top Active Vector: <span className="text-cyan-300 font-medium">{selectedRegion.topThreat}</span>
              </p>
            </div>

            <div className="text-right font-mono">
              <span className="text-[11px] text-slate-400">24h Interceptions</span>
              <p className="text-base font-bold text-rose-400">{selectedRegion.activeIncidents} Scams</p>
            </div>
          </div>

        </GlassCard>

        {/* Right Column: Real-time Live Intercept Stream */}
        <GlassCard variant="default" className="lg:col-span-5 flex flex-col justify-between">
          <LiveAttackStream />
        </GlassCard>

      </div>
    </section>
  );
};
