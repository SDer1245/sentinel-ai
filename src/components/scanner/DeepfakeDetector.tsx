'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { analyzeThreatInput } from '@/lib/threatEngine';
import { ThreatAnalysisResult } from '@/types';
import { Mic, AlertTriangle, PhoneOff, ShieldAlert, Cpu, ExternalLink } from 'lucide-react';

export const DeepfakeDetector: React.FC = () => {
  const [transcript, setTranscript] = useState('');
  const [result, setResult] = useState<ThreatAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transcript.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const res = analyzeThreatInput(transcript, 'DIGITAL_ARREST');
      setResult(res);
      setLoading(false);
    }, 700);
  };

  const loadSample = () => {
    const sampleText = "This is Officer Vikram from Narcotics Bureau Delhi. A parcel sent to Taiwan with your AADHAAR has 15 passports and MDMA drugs. You are put under digital arrest via Skype immediately. Do not tell anyone or pay ₹2 Lakhs to RBI account for verification clearance.";
    setTranscript(sampleText);
    setLoading(true);
    setTimeout(() => {
      const res = analyzeThreatInput(sampleText, 'DIGITAL_ARREST');
      setResult(res);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Mic className="w-5 h-5 text-rose-400" />
            Digital Arrest & Voice Deepfake Analyzer
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Detect high-pressure coercion, fake police officer threats, and AI voice cloning extortion.
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={loadSample} icon={<Cpu className="w-4 h-4 text-cyan-400" />}>
            Load Sample Script
          </Button>

          <a href="/voice-detector">
            <Button variant="cyber" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
              Open Voice Detector
            </Button>
          </a>
        </div>
      </div>

      <form onSubmit={handleAnalyze} className="space-y-4">
        <textarea
          rows={4}
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste call transcript, message text, or described coercion script (e.g. 'DCP Sharma called on Skype saying your AADHAAR is seized in drug parcel...')."
          className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 text-sm font-sans"
        />

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={loading}
            variant="danger"
            size="md"
            icon={<ShieldAlert className="w-4 h-4" />}
          >
            {loading ? 'Evaluating Acoustic & Coercion Neural Model...' : 'Run Neural Coercion Analysis'}
          </Button>
        </div>
      </form>

      {/* Result Display */}
      {result && (
        <GlassCard variant={result.severity === 'CRITICAL' ? 'danger' : 'success'} className="mt-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <Badge severity={result.severity} />
              <span className="text-xs font-mono text-slate-400">Neural Confidence: {result.confidenceScore}%</span>
            </div>
            <div className="flex items-center gap-2">
              <PhoneOff className="w-4 h-4 text-rose-400 animate-pulse" />
              <span className="text-xs font-mono font-bold text-rose-400">HIGH EXTRORTION RISK</span>
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white">{result.title}</h4>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">{result.summary}</p>
          </div>

          <div className="bg-rose-950/40 p-3.5 rounded-xl border border-rose-500/30 text-xs space-y-2">
            <div className="font-bold text-rose-300 font-mono">⚠️ CRITICAL DEFENSE NOTICE:</div>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              {result.threatDetails.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs text-slate-300">
              <span className="font-mono font-bold text-cyan-400">Emergency Action:</span> Disconnect call & dial 1930 Cyber Helpline.
            </div>
            <a href="#emergency-response">
              <Button variant="danger" size="sm" icon={<AlertTriangle className="w-3.5 h-3.5" />}>
                Execute 1930 Golden Hour Lockdown
              </Button>
            </a>
          </div>
        </GlassCard>
      )}
    </div>
  );
};
