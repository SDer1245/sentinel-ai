'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { SandboxTester } from '@/components/engine/SandboxTester';
import { Cpu, ShieldCheck, Share2, EyeOff, Lock, Network, Sparkles } from 'lucide-react';

export const ShieldEngine: React.FC = () => {
  const engineLayers = [
    {
      title: 'Acoustic Fourier Deepfake Model',
      description: 'Analyzes micro-pitch anomalies, spectral phase shifts, and synthetic voice artifacts in extortion calls.',
      icon: <Cpu className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: 'GNN Mule Account Tracer',
      description: 'Tracks multi-hop fund routing across thousands of compromised bank accounts in under 15ms.',
      icon: <Network className="w-5 h-5 text-indigo-400" />,
    },
    {
      title: 'APK Zero-Trust Manifest Inspector',
      description: 'Static and dynamic analysis of Android application manifests to block hidden SMS interception Trojans.',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: 'DPDP Privacy Enclave',
      description: 'On-device differential privacy ensuring personal UPI details and banking PINs are never stored or transmitted.',
      icon: <EyeOff className="w-5 h-5 text-amber-400" />,
    },
  ];

  return (
    <section id="shield-engine" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 text-xs font-mono">
          <Cpu className="w-3.5 h-3.5" />
          <span>Multi-Layer Neural Defense Engine</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Architected for <span className="gradient-text-cyan">Zero-Trust Financial Safety</span>
        </h2>
        <p className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base">
          Built on state-of-the-art neural transformers designed specifically to counteract sophisticated scam tactics in India's digital ecosystem.
        </p>
      </div>

      {/* 4 Engine Architecture Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {engineLayers.map((layer, idx) => (
          <GlassCard key={idx} variant="default" className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 w-fit">
              {layer.icon}
            </div>
            <h3 className="text-base font-bold text-white font-sans">{layer.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{layer.description}</p>
          </GlassCard>
        ))}
      </div>

      {/* Interactive Sandbox Container */}
      <GlassCard variant="glow" className="p-6 sm:p-8">
        <SandboxTester />
      </GlassCard>

    </section>
  );
};
