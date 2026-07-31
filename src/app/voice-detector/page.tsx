'use client';

import React, { useState } from 'react';
import { VoiceAnalysisResult } from '@/types/voice';
import { analyzeVoiceAudio } from '@/lib/voiceAnalyzerEngine';
import { AudioUploader } from '@/components/voice/AudioUploader';
import { VoiceAnalysisReportCard } from '@/components/voice/VoiceAnalysisReportCard';
import { CyberBackground } from '@/components/background/CyberBackground';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Mic, Volume2, ArrowLeft, Sparkles, Cpu, Activity } from 'lucide-react';

export default function VoiceDetectorPage() {
  const [analysisResult, setAnalysisResult] = useState<VoiceAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAudioSelected = (fileName: string, sampleType?: string) => {
    setLoading(true);
    setTimeout(() => {
      const result = analyzeVoiceAudio(fileName, sampleType);
      setAnalysisResult(result);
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
              <Mic className="w-5 h-5 text-rose-400" />
              <h1 className="text-base font-bold text-white font-mono tracking-tight">Sentinel<span className="text-cyan-400">Voice Security</span></h1>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/60 border border-rose-500/40 text-rose-400 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>Acoustic Fourier Deepfake Model Active</span>
          </div>
        </header>

        {/* Main Workspace */}
        <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
          
          {/* Header Title */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-rose-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sub-Second Vocal Spectral & Coercion Audit</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
              AI Voice Deepfake & <span className="gradient-text-cyan">Call Extortion Detector</span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-400 text-sm">
              Upload call recordings or select sample voice call clips to transcribe conversations, detect OTP requests, legal coercion threats, bank impersonation, and synthetic AI voice cloning.
            </p>
          </div>

          {/* Uploader or Analysis Report */}
          {loading ? (
            <GlassCard variant="glow" className="p-12 text-center space-y-4 max-w-xl mx-auto border-cyan-500/30">
              <div className="w-12 h-12 mx-auto rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white font-mono">Transcribing & Analyzing Acoustic Spectral Harmonic Grid...</h4>
                <p className="text-xs text-slate-400 font-mono">Running OTP, Threat, & Impersonation Neural Classifiers</p>
              </div>
            </GlassCard>
          ) : analysisResult ? (
            <VoiceAnalysisReportCard result={analysisResult} onReset={() => setAnalysisResult(null)} />
          ) : (
            <GlassCard variant="glow" className="p-6 sm:p-8 max-w-2xl mx-auto border-rose-500/30">
              <AudioUploader onAudioSelect={handleAudioSelected} />
            </GlassCard>
          )}

        </div>

        <Footer />
      </div>
    </main>
  );
}
