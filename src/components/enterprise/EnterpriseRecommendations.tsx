'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { ShieldCheck, Lock, Landmark, Server, Check } from 'lucide-react';

export const EnterpriseRecommendations: React.FC = () => {
  const directives = [
    { title: 'Enforce Sub-15ms Pre-Debit Webhooks', desc: 'Hook payment gateways directly to Sentinel GNN API before authorizing UPI PIN debits.' },
    { title: 'Deploy DPDP Zero-Storage Encryption', desc: 'Ensure all financial telemetry processed uses on-device differential privacy enclaves.' },
    { title: 'Sync Live 1930 Cyber Helpline Nodes', desc: 'Automate Golden Hour complaint draft generation for high-value fraud interceptions.' },
  ];

  return (
    <GlassCard variant="default" className="p-6 space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <Landmark className="w-5 h-5 text-amber-400" />
        <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">ENTERPRISE SECURITY & RBI COMPLIANCE DIRECTIVES</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        {directives.map((d, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 font-bold text-cyan-300">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>{d.title}</span>
            </div>
            <p className="text-slate-400 font-sans leading-relaxed text-xs">{d.desc}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
