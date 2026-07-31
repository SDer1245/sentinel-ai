'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { VoiceAnalysisResult } from '@/types/voice';
import { Cpu, Activity, AlertTriangle, ShieldCheck, KeyRound, Building2, Lock } from 'lucide-react';

interface AcousticRiskChartsProps {
  result: VoiceAnalysisResult;
}

export const AcousticRiskCharts: React.FC<AcousticRiskChartsProps> = ({ result }) => {
  const flags = [
    { label: 'OTP & Credentials Demand', detected: result.detectedFlags.otpRequest, icon: <KeyRound className="w-4 h-4 text-rose-400" /> },
    { label: 'Official Institution Impersonation', detected: result.detectedFlags.bankImpersonation, icon: <Building2 className="w-4 h-4 text-amber-400" /> },
    { label: 'Legal & Arrest Coercion Threats', detected: result.detectedFlags.threats, icon: <AlertTriangle className="w-4 h-4 text-rose-400" /> },
    { label: 'High Pressure Urgency Tactics', detected: result.detectedFlags.pressureTactics, icon: <Activity className="w-4 h-4 text-yellow-400" /> },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      {/* Chart 1: Acoustic Deepfake Spectral Analysis */}
      <GlassCard variant="default" className="p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-white font-mono uppercase">ACOUSTIC DEEPFAKE SPECTRAL MODEL</span>
          </div>
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${result.isAcousticDeepfake ? 'bg-rose-950 text-rose-400 border border-rose-500/40' : 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'}`}>
            {result.isAcousticDeepfake ? 'SYNTHETIC VOICE DETECTED' : 'NATURAL HUMAN VOICE'}
          </span>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">Spectral Pitch Anomaly Index</span>
            <span className="text-cyan-400 font-bold">{result.deepfakeSpectralScore} / 100</span>
          </div>
          <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-700 ${result.deepfakeSpectralScore > 70 ? 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.4)]' : 'bg-emerald-500'}`}
              style={{ width: `${result.deepfakeSpectralScore}%` }}
            />
          </div>

          <p className="text-[11px] text-slate-400 font-mono leading-relaxed pt-1">
            {result.isAcousticDeepfake
              ? 'Neural Fourier analysis identified artificial pitch modulation & phase shift anomalies characteristic of AI voice cloning models.'
              : 'Spectral harmonics fall within standard human vocal cord frequency distributions.'}
          </p>
        </div>
      </GlassCard>

      {/* Chart 2: Threat Vector Checklist */}
      <GlassCard variant="default" className="p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-bold text-white font-mono uppercase">DETECTED FRAUD RISK VECTORS</span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">Neural Accuracy: {result.confidenceScore}%</span>
        </div>

        <div className="space-y-2">
          {flags.map((f, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
              <div className="flex items-center gap-2">
                {f.icon}
                <span className="text-slate-300">{f.label}</span>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${f.detected ? 'bg-rose-950 text-rose-400 border border-rose-500/40' : 'bg-slate-900 text-slate-500'}`}>
                {f.detected ? 'DETECTED ⚠️' : 'CLEAN ✔'}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>

    </div>
  );
};
