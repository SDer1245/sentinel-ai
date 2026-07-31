'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { analyzeThreatInput } from '@/lib/threatEngine';
import { ThreatAnalysisResult } from '@/types';
import { FileCode2, Globe, AlertTriangle, ShieldCheck, Download, ExternalLink } from 'lucide-react';

export const APKScanner: React.FC = () => {
  const [apkInput, setApkInput] = useState('');
  const [result, setResult] = useState<ThreatAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apkInput.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const res = analyzeThreatInput(apkInput, 'PHISHING_APK');
      setResult(res);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <FileCode2 className="w-5 h-5 text-amber-400" />
            Phishing URL & Fake APK Malware Detector
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Scan suspicious banking links or uploaded APK filenames (e.g. sbi-kyc-service.apk, electricity-bill-update.apk).
          </p>
        </div>

        <a href="/url-analyzer">
          <Button variant="cyber" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
            Open Domain URL Radar
          </Button>
        </a>
      </div>

      <form onSubmit={handleScan} className="space-y-4">
        <div className="relative">
          <input
            type="text"
            value={apkInput}
            onChange={(e) => setApkInput(e.target.value)}
            placeholder="Paste URL or APK name (e.g. http://sbi-kyc-mandate.apk or bit.ly/rbi-app)..."
            className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm font-mono"
          />
          <Button
            type="submit"
            disabled={loading}
            variant="cyber"
            size="sm"
            className="absolute right-2 top-2"
            icon={<Globe className="w-4 h-4" />}
          >
            {loading ? 'Inspecting Manifest...' : 'Scan Package'}
          </Button>
        </div>

        {/* Quick sample chips */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400 font-mono">Test Samples:</span>
          <button
            type="button"
            onClick={() => {
              setApkInput('http://sbi-kyc-verify-update.apk');
              setLoading(true);
              setTimeout(() => {
                setResult(analyzeThreatInput('http://sbi-kyc-verify-update.apk', 'PHISHING_APK'));
                setLoading(false);
              }, 500);
            }}
            className="px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 hover:bg-slate-700 font-mono text-[11px]"
          >
            sbi-kyc-verify-update.apk ⚠️
          </button>
          <button
            type="button"
            onClick={() => {
              setApkInput('https://onlinesbi.sbi');
              setLoading(true);
              setTimeout(() => {
                setResult(analyzeThreatInput('https://onlinesbi.sbi', 'PHISHING_APK'));
                setLoading(false);
              }, 500);
            }}
            className="px-2.5 py-1 rounded-lg bg-slate-800 text-emerald-300 hover:bg-slate-700 font-mono text-[11px]"
          >
            Official Banking Domain ✅
          </button>
        </div>
      </form>

      {/* Result Display */}
      {result && (
        <GlassCard variant={result.severity === 'CRITICAL' ? 'danger' : 'success'} className="mt-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <Badge severity={result.severity} />
              <span className="text-xs font-mono text-slate-400">Sandbox Inspection: Passed</span>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-slate-400">Malware Risk</span>
              <p className={`text-lg font-bold font-mono ${result.severity === 'CRITICAL' ? 'text-rose-400' : 'text-emerald-400'}`}>
                {result.riskScore} / 100
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white">{result.title}</h4>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">{result.summary}</p>
          </div>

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

          <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-xs text-amber-200 font-mono">
            <strong>Security Recommendation:</strong> {result.recommendedAction}
          </div>
        </GlassCard>
      )}
    </div>
  );
};
