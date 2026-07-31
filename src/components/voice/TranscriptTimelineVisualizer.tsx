'use client';

import React from 'react';
import { TranscriptSegment } from '@/types/voice';
import { Badge } from '@/components/ui/Badge';
import { AlertTriangle, Clock, User, ShieldAlert, KeyRound, Building2 } from 'lucide-react';

interface TranscriptTimelineVisualizerProps {
  segments: TranscriptSegment[];
}

export const TranscriptTimelineVisualizer: React.FC<TranscriptTimelineVisualizerProps> = ({ segments }) => {
  const getRiskBadge = (risk?: string) => {
    switch (risk) {
      case 'OTP_REQUEST':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-500/40 text-[10px] font-mono font-bold"><KeyRound className="w-3 h-3" /> OTP REQUEST DETECTED</span>;
      case 'BANK_IMPERSONATION':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-500/40 text-[10px] font-mono font-bold"><Building2 className="w-3 h-3" /> BANK IMPERSONATION</span>;
      case 'LEGAL_THREAT':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-500/40 text-[10px] font-mono font-bold"><ShieldAlert className="w-3 h-3" /> LEGAL / ARREST THREAT</span>;
      case 'PRESSURE_TACTIC':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-yellow-950 text-yellow-400 border border-yellow-500/40 text-[10px] font-mono font-bold"><AlertTriangle className="w-3 h-3" /> HIGH PRESSURE TACTIC</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-3">
        <span className="flex items-center gap-2 font-bold text-white uppercase tracking-wider">
          <Clock className="w-4 h-4 text-cyan-400" />
          TRANSCRIBED CONVERSATION TIMELINE
        </span>
        <span>{segments.length} Audio Segments Analyzed</span>
      </div>

      <div className="space-y-3">
        {segments.map((seg, idx) => {
          const isFraudster = seg.speaker.includes('Fraudster');
          return (
            <div
              key={idx}
              className={`p-4 rounded-xl border transition-all space-y-2 ${
                seg.detectedRisk
                  ? 'bg-rose-950/30 border-rose-500/40 shadow-[0_0_20px_rgba(244,63,94,0.1)]'
                  : 'bg-slate-950 border-slate-800'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="text-cyan-400 font-bold">{seg.timestamp}</span>
                  <span className={`font-semibold ${isFraudster ? 'text-rose-400' : 'text-slate-300'}`}>
                    {seg.speaker}
                  </span>
                </div>
                {getRiskBadge(seg.detectedRisk)}
              </div>

              <p className="text-sm text-slate-200 font-sans leading-relaxed">
                "{seg.text}"
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
