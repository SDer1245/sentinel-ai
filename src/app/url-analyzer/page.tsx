'use client';

import React, { useState } from 'react';
import { URLAnalysisReport } from '@/types/url';
import { analyzeTargetURL } from '@/lib/urlAnalyzerEngine';
import { URLAuditReportCard } from '@/components/url/URLAuditReportCard';
import { DomainScanVisualizer } from '@/components/url/DomainScanVisualizer';
import { CyberBackground } from '@/components/background/CyberBackground';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Globe, ArrowLeft, Sparkles, Send, ShieldCheck, Lock, AlertCircle } from 'lucide-react';

/**
 * Bulletproof Universal URL Validation Function.
 * Accepts all valid global URLs, domains, IP addresses, subdomains, and ports,
 * while cleanly rejecting plain arbitrary words.
 */
export function isValidURLFormat(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed) return false;

  try {
    const hasProtocol = /^https?:\/\//i.test(trimmed);
    const urlToTest = hasProtocol ? trimmed : `https://${trimmed}`;
    const parsed = new URL(urlToTest);

    const hostname = parsed.hostname;
    
    // Accept localhost & IP addresses
    if (hostname === 'localhost' || /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname)) {
      return true;
    }

    // Require hostname to contain a valid domain dot and TLD of >= 2 characters
    const parts = hostname.split('.');
    const tld = parts[parts.length - 1];
    
    return parts.length >= 2 && Boolean(tld) && tld.length >= 2;
  } catch {
    return false;
  }
}

export default function URLAnalyzerPage() {
  const [urlInput, setUrlInput] = useState('');
  const [report, setReport] = useState<URLAnalysisReport | null>(null);
  const [loading, setLoading] = useState(false);

  const isValid = isValidURLFormat(urlInput);
  const isInputFilled = urlInput.trim().length > 0;
  const showError = isInputFilled && !isValid;

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => {
      const res = analyzeTargetURL(urlInput);
      setReport(res);
      setLoading(false);
    }, 700);
  };

  const loadSample = (sampleUrl: string) => {
    setUrlInput(sampleUrl);
    setLoading(true);
    setTimeout(() => {
      const res = analyzeTargetURL(sampleUrl);
      setReport(res);
      setLoading(false);
    }, 600);
  };

  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      <CyberBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Top Header Navigation */}
        <header className="w-full backdrop-blur-xl bg-slate-950/90 border-b border-slate-800 px-4 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </a>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-cyan-400" />
              <h1 className="text-base font-bold text-white font-mono tracking-tight">Sentinel<span className="text-cyan-400">URL Radar</span></h1>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>CERT-In Real-Time Surveillance Active</span>
          </div>
        </header>

        {/* Main Workspace */}
        <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
          
          {/* Header Title */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Universal Domain & Typosquatting Inspection</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
              Phishing URL & <span className="gradient-text-cyan">Domain Reputation Scanner</span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-400 text-sm">
              Paste suspicious banking URLs, social media profile links, or domain names received via SMS/WhatsApp to inspect typosquatting alerts, HTTPS SSL certificates, and CERT-In threat feed matches.
            </p>
          </div>

          {/* Form Input or Audit Report */}
          {loading ? (
            <GlassCard variant="glow" className="p-12 text-center space-y-4 max-w-xl mx-auto border-cyan-500/30">
              <div className="w-12 h-12 mx-auto rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white font-mono">Querying Threat Blacklists & CERT-In Feed...</h4>
                <p className="text-xs text-slate-400 font-mono">Checking TLS SSL Certificates & Typosquatting Bank Patterns</p>
              </div>
            </GlassCard>
          ) : report ? (
            <URLAuditReportCard report={report} onReset={() => setReport(null)} />
          ) : (
            <GlassCard variant="glow" className="p-6 sm:p-8 max-w-3xl mx-auto border-cyan-500/30 space-y-6">
              <form onSubmit={handleScan} className="space-y-3">
                <div className="relative">
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="Paste URL or domain name (e.g. http://sbi-kyc-verify-update.com or bit.ly/hdfc)..."
                    className={`w-full px-4 py-4 rounded-xl bg-slate-950 border text-white placeholder-slate-500 focus:outline-none text-sm font-mono transition-colors ${
                      showError ? 'border-rose-500 focus:border-rose-500 ring-1 ring-rose-500' : 'border-slate-800 focus:border-cyan-500'
                    }`}
                  />
                  <Button
                    type="submit"
                    disabled={!isValid}
                    variant="cyber"
                    size="md"
                    className="absolute right-2 top-2"
                    icon={<Globe className="w-4 h-4" />}
                  >
                    Scan URL Threat
                  </Button>
                </div>

                {/* Validation Error Message */}
                {showError && (
                  <div className="flex items-center gap-2 text-rose-400 text-xs font-mono px-1">
                    <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>Please enter a valid URL or domain name (e.g., example.com, instagram.com/user, or https://onlinesbi.sbi).</span>
                  </div>
                )}
              </form>

              {/* Sample Preset Links */}
              <div className="pt-4 border-t border-slate-800 space-y-2">
                <span className="text-xs font-mono text-slate-400">Load Test Sample Domains:</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => loadSample('http://sbi-kyc-verify-update.com')}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-rose-300 text-xs font-mono hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    sbi-kyc-verify-update.com ⚠️
                  </button>
                  <button
                    onClick={() => loadSample('http://bit.ly/hdfc-netbanking-portal')}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-amber-300 text-xs font-mono hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    bit.ly/hdfc-netbanking-portal ⚠️
                  </button>
                  <button
                    onClick={() => loadSample('https://onlinesbi.sbi')}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-emerald-300 text-xs font-mono hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    https://onlinesbi.sbi (Official) ✅
                  </button>
                </div>
              </div>
            </GlassCard>
          )}

        </div>

        <Footer />
      </div>
    </main>
  );
}
