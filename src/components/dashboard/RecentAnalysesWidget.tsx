'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { ShieldCheck, ShieldAlert, Search, Eye, Cpu, Terminal, FileCode2 } from 'lucide-react';

interface AnalysisItem {
  id: string;
  payload: string;
  category: string;
  categoryLabel: string;
  confidence: number;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'SAFE';
  timestamp: string;
  originIP: string;
  entropy: number;
  muleNodeDetected: boolean;
  vectors: string[];
}

export const RecentAnalysesWidget: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<AnalysisItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const analyses: AnalysisItem[] = [
    {
      id: 'AN-901',
      payload: 'rbi-verify-claim@okaxis',
      category: 'UPI Spoof',
      categoryLabel: 'Fake Soundbox & Collect Trap',
      confidence: 99.4,
      severity: 'CRITICAL',
      timestamp: 'Just now',
      originIP: '185.220.101.4 (Tor Exit Node)',
      entropy: 0.94,
      muleNodeDetected: true,
      vectors: ['VPA Handle Spoofing', 'PIN Collect Deception', 'Mule Account Topology'],
    },
    {
      id: 'AN-902',
      payload: 'Skype Video Coercion Script (DCP Narcotics)',
      category: 'Digital Arrest',
      categoryLabel: 'Police Impersonation Extortion',
      confidence: 98.7,
      severity: 'CRITICAL',
      timestamp: '3m ago',
      originIP: '194.26.29.80 (VPN Relay)',
      entropy: 0.91,
      muleNodeDetected: true,
      vectors: ['Authority Coercion', 'Isolation Demand', 'RBI Clearance Account Demand'],
    },
    {
      id: 'AN-903',
      payload: 'sbi-kyc-mandate-update.apk',
      category: 'Phishing APK',
      categoryLabel: 'SMS OTP Stealer Trojan',
      confidence: 99.8,
      severity: 'CRITICAL',
      timestamp: '8m ago',
      originIP: '103.159.20.11 (Untrusted Hosting)',
      entropy: 0.88,
      muleNodeDetected: false,
      vectors: ['READ_SMS Permission Stealer', 'Remote Access Trojan (RAT)', 'Typosquatting Domain'],
    },
    {
      id: 'AN-904',
      payload: 'freshmart@hdfcbank',
      category: 'Verified Merchant',
      categoryLabel: 'NPCI Standard Merchant VPA',
      confidence: 99.9,
      severity: 'SAFE',
      timestamp: '14m ago',
      originIP: '49.36.12.180 (Jio Mumbai)',
      entropy: 0.04,
      muleNodeDetected: false,
      vectors: ['Clean Transaction History', 'Verified Merchant Certificate'],
    },
  ];

  const filtered = analyses.filter(a =>
    a.payload.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <GlassCard variant="default" className="p-6 space-y-4">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-cyan-400" />
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">RECENT AI THREAT DIAGNOSTICS</h3>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter payloads..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Grid of Diagnostic Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 transition-all cursor-pointer space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-cyan-400 font-bold">{item.id}</span>
                <span className="text-slate-500">• {item.timestamp}</span>
              </div>
              <Badge severity={item.severity} />
            </div>

            <div>
              <h4 className="text-sm font-bold text-white font-mono truncate group-hover:text-cyan-300 transition-colors">
                {item.payload}
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">{item.categoryLabel}</p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-900 text-xs font-mono">
              <span className="text-slate-400">AI Confidence: <strong className="text-white">{item.confidence}%</strong></span>
              <Button variant="ghost" size="sm" icon={<Eye className="w-3.5 h-3.5 text-cyan-400" />}>
                Inspect Verdict
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Diagnostic Modal */}
      <Modal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={`Diagnostic Inspection: ${selectedItem?.id}`}
      >
        {selectedItem && (
          <div className="space-y-4 text-xs font-mono">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <Badge severity={selectedItem.severity} />
              <span className="text-slate-400">Neural Confidence: {selectedItem.confidence}%</span>
            </div>

            <div className="space-y-2">
              <label className="text-slate-400">Analyzed Target Payload</label>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300 font-bold">
                {selectedItem.payload}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-400">Origin IP Network:</span>
                <p className="text-white font-bold mt-1">{selectedItem.originIP}</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-400">Entropy Score:</span>
                <p className="text-cyan-400 font-bold mt-1">{selectedItem.entropy}</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-slate-400">Detected Threat Vectors</label>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                {selectedItem.vectors.map((v, i) => (
                  <li key={i}>{v}</li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-200">
              <strong>Verdict Action:</strong> {selectedItem.severity === 'CRITICAL' ? 'ISOLATED & BLOCKED. Dispatched to 1930 Cyber Helpline.' : 'VERIFIED BENIGN.'}
            </div>
          </div>
        )}
      </Modal>

    </GlassCard>
  );
};
