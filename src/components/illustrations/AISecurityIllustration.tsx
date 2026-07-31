'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Cpu, Zap, Activity, CheckCircle2 } from 'lucide-react';

export const AISecurityIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square flex items-center justify-center p-4">
      {/* Outer Glow Ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-indigo-500/10 to-emerald-500/20 blur-3xl animate-pulse" />

      {/* Rotating Cyber Ring 1 */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-4 rounded-full border border-dashed border-cyan-500/30"
      />

      {/* Rotating Cyber Ring 2 (Counter) */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-12 rounded-full border border-indigo-500/20"
      />

      {/* Center Shield Graphic */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-48 h-48 sm:w-56 sm:h-56 rounded-3xl bg-slate-900/90 border border-cyan-500/40 backdrop-blur-2xl shadow-[0_0_50px_-10px_rgba(6,182,212,0.3)] flex flex-col items-center justify-center p-6 text-center space-y-3"
      >
        <div className="relative p-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-400/50">
          <Shield className="w-12 h-12 text-cyan-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-slate-900"
          />
        </div>

        <div>
          <span className="text-xs font-mono font-bold text-white tracking-widest uppercase">SENTINEL SHIELD V4</span>
          <p className="text-[10px] font-mono text-cyan-400 mt-0.5">Autonomous Fraud Interceptor</p>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          <span>0.00% Zero-Trust Leakage</span>
        </div>
      </motion.div>

      {/* Orbiting Satellite Badges */}
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-8 left-4 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-200 shadow-xl backdrop-blur-md flex items-center gap-2"
      >
        <Cpu className="w-4 h-4 text-cyan-400" />
        <span>GNN Mule Tracer</span>
      </motion.div>

      <motion.div
        animate={{ y: [6, -6, 6] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 right-4 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-200 shadow-xl backdrop-blur-md flex items-center gap-2"
      >
        <Zap className="w-4 h-4 text-amber-400" />
        <span>12.4ms Inference</span>
      </motion.div>

      <motion.div
        animate={{ x: [-5, 5, -5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-8 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-200 shadow-xl backdrop-blur-md flex items-center gap-2"
      >
        <Lock className="w-4 h-4 text-indigo-400" />
        <span>DPDP Encrypted</span>
      </motion.div>
    </div>
  );
};
