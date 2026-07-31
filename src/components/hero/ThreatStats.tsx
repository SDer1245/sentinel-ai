'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { ShieldAlert, IndianRupee, Zap, CheckCircle2 } from 'lucide-react';

export const ThreatStats: React.FC = () => {
  const stats = [
    {
      title: 'Financial Capital Saved',
      value: '₹ 842+ Crore',
      subtitle: 'Shielded across 28 Indian States',
      icon: <IndianRupee className="w-6 h-6 text-emerald-400" />,
      color: 'text-emerald-400',
    },
    {
      title: 'Attacks Neutralized',
      value: '4,850,290+',
      subtitle: 'UPI, Deepfakes & APK Trojans',
      icon: <ShieldAlert className="w-6 h-6 text-cyan-400" />,
      color: 'text-cyan-400',
    },
    {
      title: 'Neural Inference Latency',
      value: '12.4 ms',
      subtitle: 'Real-time transaction scoring',
      icon: <Zap className="w-6 h-6 text-amber-400" />,
      color: 'text-amber-400',
    },
    {
      title: 'Helpline 1930 Integration',
      value: '100% Live',
      subtitle: 'Instant cyber complaint dispatch',
      icon: <CheckCircle2 className="w-6 h-6 text-indigo-400" />,
      color: 'text-indigo-400',
    },
  ];

  return (
    <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <GlassCard key={idx} variant="default" className="relative overflow-hidden group">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">{stat.title}</p>
                <h3 className={`text-2xl sm:text-3xl font-extrabold tracking-tight mt-2 ${stat.color}`}>
                  {stat.value}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{stat.subtitle}</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/50 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};
