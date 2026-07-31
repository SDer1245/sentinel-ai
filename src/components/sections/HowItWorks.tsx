'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Cpu, ShieldCheck, PhoneCall, ArrowRight, Zap } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Multi-Modal Ingress Ingestion',
      subtitle: 'Real-time telemetry ingestion',
      description: 'Scans UPI VPAs, call transcripts, SMS text, or APK files continuously at zero latency without storing private user data.',
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
    },
    {
      step: '02',
      title: 'Neural Transformer Inference',
      subtitle: 'Cross-analyzes 4.8M threat models',
      description: 'Evaluates linguistic urgency, spectral pitch deepfakes, typosquatting domains, and mule bank graph topology in under 12.4ms.',
      icon: <Cpu className="w-5 h-5 text-indigo-400" />,
    },
    {
      step: '03',
      title: 'Pre-Debit Interception & 1930 Sync',
      subtitle: 'Instant financial protection',
      description: 'Blocks fund transfers before bank PIN entry, alerts recipient bank nodes, and dispatches Golden Hour cyber reports directly to 1930.',
      icon: <PhoneCall className="w-5 h-5 text-emerald-400" />,
    },
  ];

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Sub-15 Millisecond Defense Pipeline</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          How <span className="gradient-text-cyan">SentinelAI Shield</span> Protects You
        </h2>
        <p className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base">
          From the moment a suspicious link or call arrives to pre-debit neutralization.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((s, idx) => (
          <GlassCard key={idx} variant="default" className="relative space-y-4 p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-extrabold font-mono text-slate-700">{s.step}</span>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">{s.icon}</div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-sans">{s.title}</h3>
              <p className="text-xs font-mono text-cyan-400 mt-0.5">{s.subtitle}</p>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">{s.description}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};
