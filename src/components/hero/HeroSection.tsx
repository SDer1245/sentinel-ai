'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Zap, ArrowRight, ShieldCheck, Lock, Activity, Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { MOCK_LIVE_FEED } from '@/lib/mockData';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center overflow-hidden pt-8 pb-16 px-4 sm:px-6 lg:px-8">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] bg-gradient-to-tr from-cyan-500/20 via-indigo-500/10 to-transparent blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-emerald-500/10 blur-[100px] pointer-events-none rounded-full" />

      {/* Cyber Grid pattern */}
      <div className="absolute inset-0 bg-cyber-grid bg-[size:32px_32px] opacity-40 pointer-events-none" />

      {/* Content wrapper */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        
        {/* Top Tagline Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-mono shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)]"
        >
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>Sentinel Neural V4.2 • Real-Time Protection for 1.4B Citizens</span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-cyan-400" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
        >
          India's Autonomous <br className="hidden sm:inline" />
          <span className="gradient-text-cyan">AI Financial Defense Platform</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl mx-auto text-lg sm:text-xl text-slate-300 font-normal leading-relaxed"
        >
          Neutralize UPI spoofing, Digital Arrest extortion, Voice Deepfakes, malicious APKs, and fake trading apps before your money leaves your bank account.
        </motion.p>

        {/* Primary CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <a href="#scanner-suite" className="w-full sm:w-auto">
            <Button variant="cyber" size="lg" className="w-full sm:w-auto" icon={<Zap className="w-5 h-5" />}>
              Scan Suspected Threat Now
            </Button>
          </a>
          <a href="#threat-radar" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto" icon={<Activity className="w-5 h-5 text-emerald-400" />}>
              Explore Live Threat Radar
            </Button>
          </a>
        </motion.div>

        {/* Live Intercept Ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pt-6"
        >
          <div className="max-w-3xl mx-auto rounded-2xl bg-slate-900/80 border border-slate-800 p-3 sm:p-4 backdrop-blur-xl flex items-center gap-3 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono shrink-0">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              <span>LIVE DEFENSE FEED</span>
            </div>
            <div className="truncate text-xs sm:text-sm text-slate-300 font-mono text-left">
              <span className="text-cyan-400 font-semibold">{MOCK_LIVE_FEED[0].region}:</span> Neutralized {MOCK_LIVE_FEED[0].categoryLabel} ({MOCK_LIVE_FEED[0].preventedAmount}) • {MOCK_LIVE_FEED[0].timestamp}
            </div>
          </div>
        </motion.div>

        {/* Trust Badges Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-slate-400"
        >
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>NPCI & UPI API Ready</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            <span>DPDP Act 2023 Compliant</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Eye className="w-4 h-4 text-indigo-400" />
            <span>Zero-Trust Privacy Vault</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            <span>Sub-15ms Neural Inference</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
