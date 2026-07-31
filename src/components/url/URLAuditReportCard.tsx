'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { URLAnalysisReport } from '@/types/url';
import { DomainScanVisualizer } from './DomainScanVisualizer';
import { Download, Share2, Check, ShieldAlert, PhoneCall, FileText, Globe, Lock, AlertTriangle, ExternalLink } from 'lucide-react';

interface URLAuditReportCardProps {
  report: URLAnalysisReport;
  onReset: () => void;
}

export const URLAuditReportCard: React.FC<URLAuditReportCardProps> = ({ report, onReset }) => {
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
    navigator.clipboard.writeText(`SentinelAI Domain Audit ${report.id}: Risk Score ${report.riskPercentage}% (${report.severity}). Target: ${report.domainName}`);
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  const isCritical = report.severity === 'CRITICAL' || report.severity === 'HIGH';

  return (
    <GlassCard variant={isCritical ? 'danger' : 'success'} className="p-6 sm:p-8 space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Globe className="w-4 h-4 text-cyan-400" />
            <span>AUDIT ID: <strong className="text-white">{report.id}</strong></span>
            <span>• Target: <strong className="text-cyan-300">{report.domainName}</strong></span>
          </div>
          <h3 className="text-xl font-extrabold text-white font-mono mt-1">
            Phishing URL & Domain Reputation Audit
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleShare} icon={shared ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}>
            {shared ? 'Copied!' : 'Share Audit'}
          </Button>

          <Button variant="cyber" size="sm" onClick={handleDownloadPDF} disabled={downloading} icon={<Download className="w-4 h-4" />}>
            {downloading ? 'Exporting PDF...' : 'Download PDF Audit'}
          </Button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">Phishing Risk Index</span>
          <div className="flex items-center justify-between">
            <span className={`text-2xl font-extrabold font-mono ${isCritical ? 'text-rose-400' : 'text-emerald-400'}`}>
              {report.riskPercentage}%
            </span>
            <Badge severity={report.severity} />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">Typosquatting Status</span>
          <div className="flex items-center justify-between">
            <span className={`text-sm font-bold font-mono ${report.isTyposquatting ? 'text-rose-400' : 'text-emerald-400'}`}>
              {report.isTyposquatting ? 'IMPERSONATION DETECTED' : 'CLEAN IDENTITY'}
            </span>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${report.isTyposquatting ? 'bg-rose-950 text-rose-400 border border-rose-500/40' : 'bg-emerald-950 text-emerald-400'}`}>
              {report.isTyposquatting ? 'FLAGGED' : 'VERIFIED'}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">CERT-In Threat Feed</span>
          <div className="flex items-center justify-between">
            <span className={`text-sm font-bold font-mono ${report.blacklistedCERTIn ? 'text-rose-400' : 'text-emerald-400'}`}>
              {report.blacklistedCERTIn ? 'BLACKLISTED' : 'CLEAN'}
            </span>
            <span className="text-[10px] font-mono text-slate-400">Confidence: {report.confidenceScore}%</span>
          </div>
        </div>
      </div>

      {/* Domain Scan Radar Visualizer */}
      <DomainScanVisualizer domainName={report.domainName} isScanning={false} />

      {/* Detailed Diagnostics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs font-mono">
          <span className="font-bold text-white uppercase block border-b border-slate-800 pb-2">
            Typosquatting & Brand Impersonation
          </span>
          <div className="flex justify-between text-slate-400">
            <span>Typosquatting Alert:</span>
            <span className={report.isTyposquatting ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
              {report.isTyposquatting ? 'DETECTED (SPOOF)' : 'CLEAN'}
            </span>
          </div>
          {report.targetBrandImpersonated && (
            <div className="flex justify-between text-slate-400">
              <span>Target Brand Impersonated:</span>
              <span className="text-rose-300 font-bold">{report.targetBrandImpersonated}</span>
            </div>
          )}
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs font-mono">
          <span className="font-bold text-white uppercase block border-b border-slate-800 pb-2">
            HTTPS SSL & Encryption Security
          </span>
          <div className="flex justify-between text-slate-400">
            <span>HTTPS Connection:</span>
            <span className={report.httpsSecure ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
              {report.httpsSecure ? 'SECURE (HTTPS)' : 'INSECURE (HTTP)'}
            </span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>SSL Certificate TLS:</span>
            <span className={report.sslCertificateValid ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
              {report.sslCertificateValid ? 'VALID 256-BIT' : 'UNTRUSTED / MISSING'}
            </span>
          </div>
        </div>

      </div>

      {/* Threat Details List */}
      <div className="space-y-2">
        <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
          IDENTIFIED RISK THREAT VECTORS
        </span>
        <div className="space-y-2">
          {report.threatDetails.map((t, i) => (
            <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-200">
                <span className="flex items-center gap-1.5 text-rose-300">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                  {t.title}
                </span>
                <span className="text-rose-400 uppercase text-[10px]">{t.risk} RISK</span>
              </div>
              <p className="text-slate-400 font-sans text-xs">{t.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Security Directives */}
      <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono space-y-2">
        <strong className="text-cyan-300 font-bold block text-sm">Security Recommendation:</strong>
        <p className="text-slate-200 font-sans leading-relaxed">{report.explanation}</p>
        <ul className="list-disc list-inside space-y-1 text-slate-200 font-sans pt-1">
          {report.recommendations.map((rec, i) => (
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
          Analyze Another Domain URL
        </Button>
      </div>

    </GlassCard>
  );
};
