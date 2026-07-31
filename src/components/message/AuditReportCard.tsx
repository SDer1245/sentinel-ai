'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MessageAnalysisReport } from '@/types/message';
import { Download, Share2, Check, ShieldAlert, AlertTriangle, FileText, PhoneCall, Link2, Phone } from 'lucide-react';
import { HighlightedTextVisualizer } from './HighlightedTextVisualizer';

interface AuditReportCardProps {
  report: MessageAnalysisReport;
  onReset: () => void;
}

export const AuditReportCard: React.FC<AuditReportCardProps> = ({ report, onReset }) => {
  const [downloading, setDownloading] = useState(false);
  const [shared, setShared] = useState(false);

  const handleDownloadPDF = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      // Trigger browser print/pdf prompt
      window.print();
    }, 600);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`SentinelAI Threat Report ${report.id}: Risk Score ${report.riskPercentage}% (${report.severity}). Details: ${report.summary}`);
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <GlassCard variant={report.severity === 'CRITICAL' ? 'danger' : 'success'} className="p-6 sm:p-8 space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>REPORT ID: <strong className="text-white">{report.id}</strong></span>
            <span>• {report.timestamp}</span>
          </div>
          <h3 className="text-xl font-extrabold text-white font-mono mt-1">
            {report.socialEngineeringType}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleShare} icon={shared ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}>
            {shared ? 'Copied Link!' : 'Share Report'}
          </Button>

          <Button variant="cyber" size="sm" onClick={handleDownloadPDF} disabled={downloading} icon={<Download className="w-4 h-4" />}>
            {downloading ? 'Exporting PDF...' : 'Download PDF Audit'}
          </Button>
        </div>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Risk Percentage Box */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">Neural Risk Score</span>
          <div className="flex items-center justify-between">
            <span className={`text-2xl font-extrabold font-mono ${report.riskPercentage > 80 ? 'text-rose-400' : 'text-emerald-400'}`}>
              {report.riskPercentage}%
            </span>
            <Badge severity={report.severity} />
          </div>
        </div>

        {/* Urgency Score Box */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">Urgency & Coercion Index</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-extrabold font-mono text-amber-400">
              {report.urgencyScore} / 100
            </span>
            <span className="text-[10px] font-mono text-amber-400 px-2 py-0.5 rounded bg-amber-950">HIGH PRESSURE</span>
          </div>
        </div>

        {/* Channel Indicator */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">Message Channel</span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold font-mono text-cyan-400">{report.channel}</span>
            <span className="text-[10px] font-mono text-slate-400">AI Confidence: {report.confidenceScore}%</span>
          </div>
        </div>

      </div>

      {/* Highlighted Text Visualizer */}
      <HighlightedTextVisualizer originalText={report.originalText} spans={report.highlightedSpans} />

      {/* Suspicious Links & Phone Numbers Extraction */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-300">
            <Link2 className="w-4 h-4 text-cyan-400" />
            <span>Extracted Suspicious Links ({report.suspiciousLinks.length})</span>
          </div>
          {report.suspiciousLinks.length ? (
            <ul className="space-y-1">
              {report.suspiciousLinks.map((link, idx) => (
                <li key={idx} className="text-xs font-mono text-rose-300 truncate bg-rose-950/40 p-2 rounded border border-rose-500/30">
                  ⚠️ {link}
                </li>
              ))}
            </ul>
          ) : (
            <span className="text-xs font-mono text-slate-500">No external links found.</span>
          )}
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-300">
            <Phone className="w-4 h-4 text-amber-400" />
            <span>Extracted Sender Numbers ({report.suspiciousPhoneNumbers.length})</span>
          </div>
          {report.suspiciousPhoneNumbers.length ? (
            <ul className="space-y-1">
              {report.suspiciousPhoneNumbers.map((phone, idx) => (
                <li key={idx} className="text-xs font-mono text-amber-300 truncate bg-amber-950/40 p-2 rounded border border-amber-500/30">
                  📞 {phone}
                </li>
              ))}
            </ul>
          ) : (
            <span className="text-xs font-mono text-slate-500">No phone numbers found.</span>
          )}
        </div>

      </div>

      {/* Recommended Directive */}
      <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-200 space-y-1">
        <strong className="text-cyan-300 font-bold block">Security Directive & Action Plan:</strong>
        <p className="font-sans leading-relaxed text-slate-200">{report.recommendedAction}</p>
      </div>

      {/* Footer Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-800">
        <a href="tel:1930">
          <Button variant="danger" size="sm" icon={<PhoneCall className="w-4 h-4" />}>
            Call 1930 Cyber Helpline
          </Button>
        </a>

        <Button variant="outline" size="sm" onClick={onReset}>
          Analyze Another Message
        </Button>
      </div>

    </GlassCard>
  );
};
