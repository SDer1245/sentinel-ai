'use client';

import React from 'react';
import { Shield, Lock, ExternalLink, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800/80 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                <Shield className="w-5 h-5 text-cyan-400" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Sentinel<span className="text-cyan-400">AI</span></span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              India's Autonomous AI Financial Safety & Anti-Extortion Platform. Protecting 1.4 Billion citizens across UPI payments, voice calls, SMS, and digital banking rails.
            </p>
            <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
              <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800">DPDP Act 2023 Compliant</span>
              <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800">RBI CSITE Standards</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
            <div className="space-y-3">
              <h4 className="font-mono font-bold text-white uppercase tracking-wider">AI Scanners</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#scanner-suite" className="hover:text-cyan-400 transition-colors">UPI VPA & QR Scanner</a></li>
                <li><a href="#scanner-suite" className="hover:text-cyan-400 transition-colors">Digital Arrest Detector</a></li>
                <li><a href="#scanner-suite" className="hover:text-cyan-400 transition-colors">Phishing APK Inspection</a></li>
                <li><a href="#scanner-suite" className="hover:text-cyan-400 transition-colors">WhatsApp Message Parser</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono font-bold text-white uppercase tracking-wider">Threat Engine</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#threat-radar" className="hover:text-cyan-400 transition-colors">Live Threat Radar</a></li>
                <li><a href="#shield-engine" className="hover:text-cyan-400 transition-colors">GNN Mule Account Graph</a></li>
                <li><a href="#shield-engine" className="hover:text-cyan-400 transition-colors">Acoustic Transformer</a></li>
                <li><a href="#shield-engine" className="hover:text-cyan-400 transition-colors">Neural Telemetry Sandbox</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono font-bold text-white uppercase tracking-wider">Emergency</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#emergency-response" className="hover:text-rose-400 transition-colors text-rose-300 font-semibold">Call 1930 Cyber Helpline</a></li>
                <li><a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors flex items-center gap-1">cybercrime.gov.in <ExternalLink className="w-3 h-3" /></a></li>
                <li><a href="#developer-api" className="hover:text-cyan-400 transition-colors">Developer Telemetry SDK</a></li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono gap-4">
          <p>© 2026 SentinelAI Platform. Built for India's Financial Security.</p>
          <div className="flex items-center gap-1">
            <span>Powered by Next.js 15, React 19 & Neural Transformer Models</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
