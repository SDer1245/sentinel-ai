'use client';

import React from 'react';
import { Globe, Lock, ShieldCheck, AlertOctagon, Radio, Cpu } from 'lucide-react';

interface DomainScanVisualizerProps {
  domainName: string;
  isScanning: boolean;
}

export const DomainScanVisualizer: React.FC<DomainScanVisualizerProps> = ({ domainName, isScanning }) => {
  return (
    <div className="relative p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 overflow-hidden">
      
      {/* Animated Radar Scanning Sweeper */}
      {isScanning && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent animate-scan-line pointer-events-none z-10" />
      )}

      <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>NEURAL DOMAIN RADAR & TYPOSQUATTING SURVEILLANCE</span>
        </div>
        <span>Target: <strong className="text-cyan-300 font-bold">{domainName || 'Target Domain'}</strong></span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px]">Brand Typosquatting Check</span>
          <div className="flex items-center justify-between text-white font-bold">
            <span>Identity Audit</span>
            <span className="text-cyan-400 text-[10px]">{isScanning ? 'Auditing...' : 'Complete'}</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px]">SSL Certificate TLS</span>
          <div className="flex items-center justify-between text-white font-bold">
            <span>TLS Handshake</span>
            <span className="text-emerald-400 text-[10px]">{isScanning ? 'Verifying...' : 'Complete'}</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-slate-400 text-[10px]">CERT-In Blacklist Feed</span>
          <div className="flex items-center justify-between text-white font-bold">
            <span>Feed Sync</span>
            <span className="text-amber-400 text-[10px]">{isScanning ? 'Matching...' : 'Synced'}</span>
          </div>
        </div>
      </div>

    </div>
  );
};
