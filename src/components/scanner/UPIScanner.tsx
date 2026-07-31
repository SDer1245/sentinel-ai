'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { analyzeThreatInput } from '@/lib/threatEngine';
import { ThreatAnalysisResult } from '@/types';
import { QrCode, Search, ShieldCheck, AlertOctagon, ExternalLink } from 'lucide-react';

export const UPIScanner: React.FC = () => {
  const [upiInput, setUpiInput] = useState('');
  const [result, setResult] = useState<ThreatAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!upiInput.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const res = analyzeThreatInput(upiInput, 'UPI_SPOOF');
      setResult(res);
      setLoading(false);
    }, 600);
  };

  const setSample = (sample: string) => {
    setUpiInput(sample);
    setLoading(true);
    setTimeout(() => {
      const res = analyzeThreatInput(sample, 'UPI_SPOOF');
      setResult(res);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <QrCode className="w-5 h-5 text-cyan-400" />
            UPI & Soundbox Payment Verifier
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Detect spoofed VPA handles, fake QR refund traps, and unauthorized collect requests.
          </p>
        </div>

        <a href="/qr-scanner">
          <Button variant="cyber" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
            Open Camera QR Scanner
          </Button>
        </a>
      </div>

      <form onSubmit={handleScan} className="space-y-4">
        <div className="relative">
          <input
            type="text"
            value={upiInput}
            onChange={(e) => setUpiInput(e.target.value)}
            placeholder="Enter UPI VPA (e.g. cashback-reward@okaxis or rbi-claim@ybl)..."
            className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm font-mono"
          />
          <Button
            type="submit"
            disabled={loading}
            variant="cyber"
            size="sm"
            className="absolute right-2 top-2"
            icon={<Search className="w-4 h-4" />}
          >
            {loading ? 'Analyzing VPA...' : 'Verify UPI'}
          </Button>
        </div>

        {/* Quick sample chips */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400 font-mono">Test Samples:</span>
          <button
            type="button"
            onClick={() => setSample('cashback-reward-rbi@ybl')}
            className="px-2.5 py-1 rounded-lg bg-slate-800 text-rose-300 hover:bg-slate-700 font-mono text-[11px]"
          >
            Fake Cashback VPA ⚠️
          </button>
          <button
            type="button"
            onClick={() => setSample('freshmart@hdfcbank')}
            className="px-2.5 py-1 rounded-lg bg-slate-800 text-emerald-300 hover:bg-slate-700 font-mono text-[11px]"
          >
            Verified Merchant VPA ✅
          </button>
        </div>
      </form>

      {/* Result Display */}
      {result && (
        <GlassCard variant={result.severity === 'CRITICAL' ? 'danger' : 'success'} className="mt-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <Badge severity={result.severity} />
              <span className="text-xs font-mono text-slate-400">Confidence: {result.confidenceScore}%</span>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-slate-400">Risk Score</span>
              <p className={`text-lg font-bold font-mono ${result.severity === 'CRITICAL' ? 'text-rose-400' : 'text-emerald-400'}`}>
                {result.riskScore} / 100
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white">{result.title}</h4>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">{result.summary}</p>
          </div>

          {/* Detected Risk Vectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {result.detectedVectors.map((v, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between font-mono font-semibold text-slate-200">
                  <span>{v.label}</span>
                  <span className={v.risk === 'high' ? 'text-rose-400' : 'text-emerald-400'}>{v.risk.toUpperCase()}</span>
                </div>
                <p className="text-slate-400">{v.description}</p>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs text-cyan-200 font-mono">
            <strong>Recommended Action:</strong> {result.recommendedAction}
          </div>
        </GlassCard>
      )}
    </div>
  );
};
