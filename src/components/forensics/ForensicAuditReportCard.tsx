'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ScreenshotForensicReport } from '@/types/forensics';
import { InteractiveBoundingBoxViewer } from './InteractiveBoundingBoxViewer';
import { Download, Share2, Check, ShieldAlert, PhoneCall, FileText, FileSearch, Layers, Sparkles } from 'lucide-react';

interface ForensicAuditReportCardProps {
  report: ScreenshotForensicReport;
  onReset: () => void;
}

export const ForensicAuditReportCard: React.FC<ForensicAuditReportCardProps> = ({ report, onReset }) => {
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
    navigator.clipboard.writeText(`SentinelAI Image Forensic Report ${report.id}: Fraud Score ${report.fraudScore}% (${report.severity}). Summary: ${report.detailedExplanation}`);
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
            <span>FORENSIC REPORT: <strong className="text-white">{report.id}</strong></span>
            <span>• File: <strong className="text-cyan-300">{report.fileName}</strong></span>
          </div>
          <h3 className="text-xl font-extrabold text-white font-mono mt-1">
            Payment Screenshot Forgery Audit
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

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">Image Fraud Score</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-extrabold font-mono text-rose-400">{report.fraudScore}%</span>
            <Badge severity={report.severity} />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">ELA Error Level Analysis</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-extrabold font-mono text-amber-400">{report.metadata.elaScore} / 100</span>
            <span className="text-[10px] font-mono text-amber-400 px-2 py-0.5 rounded bg-amber-950">OVERLAY NOISE</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">OCR Extracted App</span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold font-mono text-cyan-400">{report.ocrData.appName}</span>
            <span className="text-[10px] font-mono text-slate-400">Confidence: {report.confidenceScore}%</span>
          </div>
        </div>
      </div>

      {/* Interactive Bounding Box Viewer */}
      <InteractiveBoundingBoxViewer
        appName={report.ocrData.appName}
        amount={report.ocrData.amount}
        utr={report.ocrData.utr}
        timestamp={report.ocrData.timestamp}
        regions={report.highlightedRegions}
      />

      {/* OCR & EXIF Metadata Inspection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* OCR Data */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs font-mono">
          <span className="font-bold text-white uppercase block border-b border-slate-800 pb-2">
            OCR Extracted Text & Checksum
          </span>
          <div className="flex justify-between text-slate-400">
            <span>UTR Ref:</span>
            <span className="text-rose-400 font-bold">{report.ocrData.utr}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Extracted Amount:</span>
            <span className="text-white font-bold">{report.ocrData.amount}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Payee Name:</span>
            <span className="text-slate-200">{report.ocrData.payeeName}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Payer VPA:</span>
            <span className="text-cyan-400">{report.ocrData.payerVPA}</span>
          </div>
        </div>

        {/* Metadata Inspection */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs font-mono">
          <span className="font-bold text-white uppercase block border-b border-slate-800 pb-2">
            EXIF & Image Manipulation Flags
          </span>
          <div className="flex justify-between text-slate-400">
            <span>Software Signature:</span>
            <span className="text-rose-400 font-bold">{report.metadata.softwareSignature || 'Clean'}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Text Font Alignment:</span>
            <span className={report.manipulationFlags.fontAlignmentMismatch ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
              {report.manipulationFlags.fontAlignmentMismatch ? 'MISMATCH (FORGED)' : 'VALID'}
            </span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Pixel Cloning Layer:</span>
            <span className={report.manipulationFlags.pixelCloningDetected ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
              {report.manipulationFlags.pixelCloningDetected ? 'DETECTED' : 'CLEAN'}
            </span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>EXIF Metadata Stripped:</span>
            <span className="text-amber-400 font-bold">{report.metadata.exifStripped ? 'YES' : 'NO'}</span>
          </div>
        </div>

      </div>

      {/* Forensic Verdict & Recommendations */}
      <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono space-y-2">
        <strong className="text-cyan-300 font-bold block text-sm">Forensic Verdict Summary:</strong>
        <p className="text-slate-200 font-sans leading-relaxed">{report.detailedExplanation}</p>
        <ul className="list-disc list-inside space-y-1 text-slate-200 font-sans pt-1">
          {report.recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-800">
        <a href="tel:1930">
          <Button variant="danger" size="sm" icon={<PhoneCall className="w-4 h-4" />}>
            Call 1930 Cyber Helpline
          </Button>
        </a>

        <Button variant="outline" size="sm" onClick={onReset}>
          Audit Another Payment Screenshot
        </Button>
      </div>

    </GlassCard>
  );
};
