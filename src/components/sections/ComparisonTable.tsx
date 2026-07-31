'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Check, X, Shield, Sparkles, Building2 } from 'lucide-react';

export const ComparisonTable: React.FC = () => {
  const features = [
    { name: 'UPI VPA Handle Verification', basic: false, citizen: true, enterprise: true },
    { name: 'Digital Arrest Call Transcript Analysis', basic: false, citizen: true, enterprise: true },
    { name: 'Acoustic Deepfake Voice Detection', basic: false, citizen: true, enterprise: true },
    { name: 'Phishing APK Manifest Trojan Audit', basic: false, citizen: true, enterprise: true },
    { name: '1930 Cyber Helpline Golden Hour Integration', basic: false, citizen: true, enterprise: true },
    { name: 'Sub-15ms Pre-Debit Gateway Hook API', basic: false, citizen: false, enterprise: true },
    { name: 'Graph Neural Network Mule Account Graph', basic: false, citizen: false, enterprise: true },
    { name: 'Custom Bank Telemetry Webhooks & SLA', basic: false, citizen: false, enterprise: true },
  ];

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Tiered Security Architecture</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Choose Your <span className="gradient-text-shield">Protection Tier</span>
        </h2>
        <p className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base">
          SentinelAI is 100% Free & Open Access for Indian Citizens, with Enterprise Telemetry APIs for Banks and Fintech Platforms.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Basic Consumer Antivirus */}
        <GlassCard variant="default" className="space-y-6 flex flex-col justify-between opacity-70">
          <div>
            <span className="text-xs font-mono text-slate-400">Legacy Security</span>
            <h3 className="text-xl font-bold text-white mt-1">Standard Antivirus</h3>
            <p className="text-xs text-slate-400 mt-2">Basic phone file scanners. Ineffective against psychological coercion and UPI traps.</p>
            <div className="text-2xl font-bold text-slate-400 mt-4 font-mono">Legacy</div>
          </div>

          <div className="space-y-3 text-xs">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-2">
                {f.basic ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-slate-600" />}
                <span className={f.basic ? 'text-slate-200' : 'text-slate-500'}>{f.name}</span>
              </div>
            ))}
          </div>

          <Button variant="outline" size="md" className="w-full" disabled>
            Legacy Tier
          </Button>
        </GlassCard>

        {/* Citizen Shield Plan (Recommended & Highlighted) */}
        <GlassCard variant="glow" className="space-y-6 flex flex-col justify-between border-cyan-500/50 relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-cyan-500 text-slate-950 text-[10px] font-mono font-bold uppercase tracking-wider">
            FREE FOR ALL CITIZENS
          </div>

          <div>
            <span className="text-xs font-mono text-cyan-400">100% Free Citizen Safety</span>
            <h3 className="text-xl font-bold text-white mt-1">Sentinel Citizen Shield</h3>
            <p className="text-xs text-slate-300 mt-2">Full access to AI scanners, deepfake detector, and 1930 helpline emergency dispatch.</p>
            <div className="text-3xl font-extrabold text-cyan-400 mt-4 font-mono">₹ 0 <span className="text-xs text-slate-400 font-normal">/ forever</span></div>
          </div>

          <div className="space-y-3 text-xs">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-2">
                {f.citizen ? <Check className="w-4 h-4 text-cyan-400" /> : <X className="w-4 h-4 text-slate-600" />}
                <span className={f.citizen ? 'text-slate-200 font-medium' : 'text-slate-500'}>{f.name}</span>
              </div>
            ))}
          </div>

          <a href="#scanner-suite">
            <Button variant="cyber" size="md" className="w-full" icon={<Shield className="w-4 h-4" />}>
              Launch Citizen Scanner
            </Button>
          </a>
        </GlassCard>

        {/* Enterprise Bank Plan */}
        <GlassCard variant="default" className="space-y-6 flex flex-col justify-between border-amber-500/30">
          <div>
            <span className="text-xs font-mono text-amber-400">Institutional Integration</span>
            <h3 className="text-xl font-bold text-white mt-1">Enterprise Bank Gateway</h3>
            <p className="text-xs text-slate-300 mt-2">High-throughput sub-15ms fraud prevention API for banks, gateways, and UPI apps.</p>
            <div className="text-2xl font-bold text-amber-400 mt-4 font-mono">Custom SLA</div>
          </div>

          <div className="space-y-3 text-xs">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-2">
                {f.enterprise ? <Check className="w-4 h-4 text-amber-400" /> : <X className="w-4 h-4 text-slate-600" />}
                <span className={f.enterprise ? 'text-slate-200 font-medium' : 'text-slate-500'}>{f.name}</span>
              </div>
            ))}
          </div>

          <a href="#developer-api">
            <Button variant="outline" size="md" className="w-full" icon={<Building2 className="w-4 h-4 text-amber-400" />}>
              View Developer API
            </Button>
          </a>
        </GlassCard>

      </div>
    </section>
  );
};
