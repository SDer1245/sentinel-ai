'use client';

import React, { useState } from 'react';
import { ScreenshotForensicReport } from '@/types/forensics';
import { analyzeScreenshot } from '@/lib/forensicsEngine';
import { ScreenshotUploader } from '@/components/forensics/ScreenshotUploader';
import { ForensicAuditReportCard } from '@/components/forensics/ForensicAuditReportCard';
import { CyberBackground } from '@/components/background/CyberBackground';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { FileImage, ArrowLeft, Sparkles, Layers, Eye } from 'lucide-react';

export default function ScreenshotForensicsPage() {
  const [report, setReport] = useState<ScreenshotForensicReport | null>(null);
  const [loading, setLoading] = useState(false);

  const handleImageSelected = (fileName: string, sampleType?: string) => {
    setLoading(true);
    setTimeout(() => {
      const result = analyzeScreenshot(fileName, sampleType);
      setReport(result);
      setLoading(false);
    }, 800);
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
              <FileImage className="w-5 h-5 text-amber-400" />
              <h1 className="text-base font-bold text-white font-mono tracking-tight">Sentinel<span className="text-cyan-400">Forensic Vision</span></h1>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/40 text-amber-400 text-xs font-mono">
            <Layers className="w-3.5 h-3.5" />
            <span>ELA Pixel Manipulation & OCR Inspector Active</span>
          </div>
        </header>

        {/* Main Workspace */}
        <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
          
          {/* Header Title */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-amber-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sub-Second OCR & Pixel Manipulation Audit</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
              Payment Screenshot <span className="gradient-text-cyan">Forgery Inspector</span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-400 text-sm">
              Upload GPay, PhonePe, Paytm, or BHIM receipt screenshots to perform OCR text extraction, inspect EXIF software signatures, analyze Error Level Analysis (ELA) grid noise, and highlight manipulated text regions.
            </p>
          </div>

          {/* Uploader or Forensic Audit Report */}
          {loading ? (
            <GlassCard variant="glow" className="p-12 text-center space-y-4 max-w-xl mx-auto border-cyan-500/30">
              <div className="w-12 h-12 mx-auto rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white font-mono">Extracting OCR Text & Running ELA Compression Audit...</h4>
                <p className="text-xs text-slate-400 font-mono">Checking UTR Checksum & Photoshop Software Signatures</p>
              </div>
            </GlassCard>
          ) : report ? (
            <ForensicAuditReportCard report={report} onReset={() => setReport(null)} />
          ) : (
            <GlassCard variant="glow" className="p-6 sm:p-8 max-w-2xl mx-auto border-amber-500/30">
              <ScreenshotUploader onImageSelect={handleImageSelected} />
            </GlassCard>
          )}

        </div>

        <Footer />
      </div>
    </main>
  );
}
