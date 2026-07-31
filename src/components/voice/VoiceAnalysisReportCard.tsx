'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { VoiceAnalysisResult } from '@/types/voice';
import { AudioWaveformVisualizer } from './AudioWaveformVisualizer';
import { TranscriptTimelineVisualizer } from './TranscriptTimelineVisualizer';
import { AcousticRiskCharts } from './AcousticRiskCharts';
import { Download, Share2, Check, ShieldAlert, PhoneCall, FileText, KeyRound, Sparkles } from 'lucide-react';

interface VoiceAnalysisReportCardProps {
  result: VoiceAnalysisResult;
  onReset: () => void;
}

export const VoiceAnalysisReportCard: React.FC<VoiceAnalysisReportCardProps> = ({ result, onReset }) => {
  const [downloading, setDownloading] = useState(false);
  const [shared, setShared] = useState(false);

  const handleDownloadPDF = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      window.print();
    }, 600);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`SentinelAI Voice Scam Audit ${result.id}: Risk Score ${result.riskScore}% (${result.severity}). Summary: ${result.summary}`);
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <GlassCard variant={result.severity === 'CRITICAL' ? 'danger' : 'success'} className="p-6 sm:p-8 space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>AUDIT ID: <strong className="text-white">{result.id}</strong></span>
            <span>• File: <strong className="text-cyan-300">{result.audioFileName}</strong></span>
          </div>
          <h3 className="text-xl font-extrabold text-white font-mono mt-1">
            Voice Threat & Acoustic Deepfake Diagnostic
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleShare} icon={shared ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}>
            {shared ? 'Copied!' : 'Share Report'}
          </Button>

          <Button variant="cyber" size="sm" onClick={handleDownloadPDF} disabled={downloading} icon={<Download className="w-4 h-4" />}>
            {downloading ? 'Exporting PDF...' : 'Download PDF Audit'}
          </Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">Neural Threat Score</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-extrabold font-mono text-rose-400">{result.riskScore} / 100</span>
            <Badge severity={result.severity} />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">AI Neural Confidence</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-extrabold font-mono text-cyan-400">{result.confidenceScore}%</span>
            <span className="text-[10px] font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-950">VERIFIED</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">Acoustic Model Result</span>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold font-mono text-white">
              {result.isAcousticDeepfake ? 'AI DEEPFAKE' : 'HUMAN VOICE'}
            </span>
            <span className="text-[10px] font-mono text-amber-400 px-2 py-0.5 rounded bg-amber-950">SPECTRAL {result.deepfakeSpectralScore}%</span>
          </div>
        </div>
      </div>

      {/* Audio Waveform Animation Visualizer */}
      <AudioWaveformVisualizer duration={result.duration} isPlaying={true} />

      {/* Detected Keywords Chips */}
      <div className="space-y-2">
        <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
          EXTRACTED HIGH-RISK KEYWORDS
        </span>
        <div className="flex flex-wrap gap-2">
          {result.keywords.map((kw, i) => (
            <span key={i} className="px-3 py-1 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-mono font-semibold">
              ⚠️ {kw}
            </span>
          ))}
        </div>
      </div>

      {/* Acoustic Risk Charts */}
      <AcousticRiskCharts result={result} />

      {/* Transcribed Timeline Visualizer */}
      <TranscriptTimelineVisualizer segments={result.transcriptSegments} />

      {/* Safety Recommendations */}
      <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono space-y-2">
        <strong className="text-cyan-300 font-bold block text-sm">Actionable Security Recommendations:</strong>
        <ul className="list-disc list-inside space-y-1.5 text-slate-200 font-sans">
          {result.recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>

      {/* Footer Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-800">
        <a href="tel:1930">
          <Button variant="danger" size="sm" icon={<PhoneCall className="w-4 h-4" />}>
            Call 1930 Cyber Helpline
          </Button>
        </a>

        <Button variant="outline" size="sm" onClick={onReset}>
          Analyze Another Voice Recording
        </Button>
      </div>

    </GlassCard>
  );
};
