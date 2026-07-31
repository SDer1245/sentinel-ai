'use client';

import React from 'react';
import { SuspiciousSpan } from '@/types/message';
import { AlertTriangle, Info } from 'lucide-react';

interface HighlightedTextVisualizerProps {
  originalText: string;
  spans: SuspiciousSpan[];
}

export const HighlightedTextVisualizer: React.FC<HighlightedTextVisualizerProps> = ({
  originalText,
  spans,
}) => {
  if (!spans.length) {
    return (
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm font-sans text-slate-200 leading-relaxed">
        {originalText}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <span className="flex items-center gap-1.5 text-rose-400 font-bold">
          <AlertTriangle className="w-3.5 h-3.5" />
          Highlighted Threat Markers ({spans.length} Identified)
        </span>
        <span>Hover over highlighted spans for risk reasons</span>
      </div>

      {/* Text Block */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm font-sans text-slate-200 leading-relaxed space-y-3">
        <p className="whitespace-pre-wrap">{originalText}</p>
      </div>

      {/* Threat Markers Legend List */}
      <div className="space-y-2">
        {spans.map((span, idx) => (
          <div key={idx} className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-xs font-mono space-y-1">
            <div className="flex items-center justify-between font-bold text-rose-300">
              <span>"{span.text}"</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 uppercase">
                {span.severity} RISK
              </span>
            </div>
            <p className="text-slate-300 font-sans text-xs">{span.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
