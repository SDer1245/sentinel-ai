'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Sparkles, Check, ShieldAlert, ArrowRight, RefreshCw } from 'lucide-react';

export const AISuggestionsWidget: React.FC = () => {
  const [executed, setExecuted] = useState<number[]>([]);

  const suggestions = [
    { id: 1, title: 'Auto-Block Jamtara VPA Clusters', desc: 'AI detected 14 new VPA handles matching known refund trap entropy.', action: 'Deploy Rule' },
    { id: 2, title: 'Rotate RBI CSITE Gateway Keys', desc: 'Precautionary 30-day API token rotation for high-volume banking nodes.', action: 'Rotate Keys' },
    { id: 3, title: 'Enable Coercion Video Backdrop Filter', desc: 'Flag video calls showing police background uniforms with non-GOV IP origins.', action: 'Enable Filter' },
  ];

  const handleExecute = (id: number) => {
    setExecuted([...executed, id]);
  };

  return (
    <GlassCard variant="glow" className="p-6 space-y-6 border-indigo-500/30">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">AI AUTONOMOUS DEFENSE DIRECTIVES</h3>
        </div>
        <span className="text-[11px] font-mono text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-500/30">
          Neural Suggestions: 3 Ready
        </span>
      </div>

      <div className="space-y-3">
        {suggestions.map((s) => {
          const isDone = executed.includes(s.id);
          return (
            <div key={s.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-bold text-white font-mono text-xs">
                  <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
                  {s.title}
                </div>
                <p className="text-xs text-slate-400">{s.desc}</p>
              </div>

              <Button
                variant={isDone ? 'shield' : 'cyber'}
                size="sm"
                onClick={() => handleExecute(s.id)}
                disabled={isDone}
                icon={isDone ? <Check className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
              >
                {isDone ? 'Rule Active' : s.action}
              </Button>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};
