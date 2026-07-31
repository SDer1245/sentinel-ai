'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { UPIScanner } from '@/components/scanner/UPIScanner';
import { DeepfakeDetector } from '@/components/scanner/DeepfakeDetector';
import { APKScanner } from '@/components/scanner/APKScanner';
import { MessageParser } from '@/components/scanner/MessageParser';
import { QrCode, Mic, FileCode2, MessageSquareText, Sparkles } from 'lucide-react';

export const ScannerSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upi' | 'deepfake' | 'apk' | 'message'>('upi');

  const tabs = [
    { id: 'upi', label: 'UPI & Soundbox', icon: <QrCode className="w-4 h-4 text-cyan-400" /> },
    { id: 'deepfake', label: 'Digital Arrest & Voice', icon: <Mic className="w-4 h-4 text-rose-400" /> },
    { id: 'apk', label: 'Phishing URL & APK', icon: <FileCode2 className="w-4 h-4 text-amber-400" /> },
    { id: 'message', label: 'SMS & WhatsApp NLP', icon: <MessageSquareText className="w-4 h-4 text-indigo-400" /> },
  ];

  return (
    <section id="scanner-suite" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Heading */}
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Interactive AI Threat Diagnostic Suite</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Real-Time <span className="gradient-text-cyan">Scam Analysis Engine</span>
        </h2>
        <p className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base">
          Test any UPI VPA, extortion phone call script, suspicious app payload, or urgency SMS to get an instant neural defense risk verdict.
        </p>
      </div>

      {/* Main Glass Workspace */}
      <GlassCard variant="glow" className="p-6 sm:p-8 max-w-4xl mx-auto border-cyan-500/30">
        
        {/* Navigation Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-xl bg-slate-950/80 border border-slate-800 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center justify-center gap-2 py-3 px-3 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-slate-800 text-white shadow-lg border border-slate-700 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
            >
              {tab.icon}
              <span className="truncate">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content Panels */}
        <div className="min-h-[360px]">
          {activeTab === 'upi' && <UPIScanner />}
          {activeTab === 'deepfake' && <DeepfakeDetector />}
          {activeTab === 'apk' && <APKScanner />}
          {activeTab === 'message' && <MessageParser />}
        </div>
      </GlassCard>
    </section>
  );
};
