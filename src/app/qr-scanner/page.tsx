'use client';

import React, { useState } from 'react';
import { DecodedQRPayload, QRScanHistoryItem } from '@/types/qr';
import { parseAndVerifyQR } from '@/lib/qrDecoder';
import { CameraScanner } from '@/components/qr/CameraScanner';
import { ImageUploader } from '@/components/qr/ImageUploader';
import { QRResultCard } from '@/components/qr/QRResultCard';
import { QRSafetyTips } from '@/components/qr/QRSafetyTips';
import { CyberBackground } from '@/components/background/CyberBackground';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { QrCode, ArrowLeft, Shield, Sparkles, History, Camera, Upload } from 'lucide-react';

export default function QRScannerPage() {
  const [activeMode, setActiveMode] = useState<'camera' | 'upload'>('camera');
  const [scanResult, setScanResult] = useState<DecodedQRPayload | null>(null);

  const [history, setHistory] = useState<QRScanHistoryItem[]>([
    { id: 'QR-901', timestamp: '10 mins ago', vpa: 'cashback-claim-rbi@ybl', merchantName: 'RBI Cashback Claim (Unverified)', severity: 'CRITICAL', riskScore: 98 },
    { id: 'QR-902', timestamp: '1 hour ago', vpa: 'freshmart@hdfcbank', merchantName: 'Freshmart Supermarket', severity: 'SAFE', riskScore: 2 },
  ]);

  const handleScan = (rawQR: string) => {
    const result = parseAndVerifyQR(rawQR);
    setScanResult(result);

    // Add to history ledger
    const newItem: QRScanHistoryItem = {
      id: `QR-${Date.now().toString().slice(-3)}`,
      timestamp: 'Just now',
      vpa: result.vpa,
      merchantName: result.merchantName,
      severity: result.severity,
      riskScore: result.riskScore,
    };
    setHistory([newItem, ...history]);
  };

  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      <CyberBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Top Navigation */}
        <header className="w-full backdrop-blur-xl bg-slate-950/90 border-b border-slate-800 px-4 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </a>
            <div className="flex items-center gap-2">
              <QrCode className="w-5 h-5 text-cyan-400" />
              <h1 className="text-base font-bold text-white font-mono tracking-tight">Sentinel<span className="text-cyan-400">QR Verifier</span></h1>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>NPCI Merchant Registry Connected</span>
          </div>
        </header>

        {/* Main Content Workspace */}
        <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
          
          {/* Header Description */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Real-Time NPCI & Soundbox Verification</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
              Autonomous <span className="gradient-text-cyan">UPI QR Code Auditor</span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-400 text-sm">
              Scan any merchant QR code or upload a screenshot to instantly decode VPAs, verify soundbox pairing, and evaluate neural fraud risk.
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex justify-center">
            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveMode('camera')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  activeMode === 'camera' ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Camera className="w-4 h-4" />
                Live Camera Scan
              </button>
              <button
                onClick={() => setActiveMode('upload')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  activeMode === 'upload' ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Upload className="w-4 h-4" />
                Upload QR Screenshot
              </button>
            </div>
          </div>

          {/* Active Mode Viewport or Scan Result */}
          {scanResult ? (
            <QRResultCard payload={scanResult} onReset={() => setScanResult(null)} />
          ) : (
            <GlassCard variant="glow" className="p-6 sm:p-8 max-w-xl mx-auto border-cyan-500/30">
              {activeMode === 'camera' ? (
                <CameraScanner onScanResult={handleScan} />
              ) : (
                <ImageUploader onImageUpload={handleScan} />
              )}
            </GlassCard>
          )}

          {/* Security Safety Tips */}
          <QRSafetyTips />

          {/* Recent Scans History Table */}
          <GlassCard variant="default" className="p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <History className="w-5 h-5 text-cyan-400" />
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">RECENT QR AUDIT LEDGER</h3>
            </div>

            <div className="space-y-2">
              {history.map((h) => (
                <div key={h.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-mono">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-cyan-400 font-bold">{h.id}</span>
                      <span className="text-slate-500">• {h.timestamp}</span>
                      <span className="text-white font-bold">{h.merchantName}</span>
                    </div>
                    <p className="text-slate-400 text-[11px] mt-0.5">{h.vpa}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={h.riskScore > 50 ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>
                      {h.riskScore} / 100
                    </span>
                    <Badge severity={h.severity} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

        </div>

        <Footer />
      </div>
    </main>
  );
}
