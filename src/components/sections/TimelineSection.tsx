'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Calendar, Shield, Radio, Cpu, Lock } from 'lucide-react';

export const TimelineSection: React.FC = () => {
  const events = [
    {
      year: '2020 - 2021',
      title: 'First Wave: Jamtara UPI Collect Scams',
      desc: 'Fraudsters exploited refund collect requests on early UPI apps. Sentinel deployed basic VPA handle pattern matching.',
      status: 'RESOLVED',
      icon: <Shield className="w-4 h-4 text-cyan-400" />,
    },
    {
      year: '2022 - 2023',
      title: 'Second Wave: Illegal Loan Apps & Contact Extortion',
      desc: 'Predatory loan apps harvested contacts to blackmail users. Sentinel introduced automated APK permission manifest auditing.',
      status: 'NEUTRALIZED',
      icon: <Lock className="w-4 h-4 text-amber-400" />,
    },
    {
      year: '2024 - 2025',
      title: 'Third Wave: Digital Arrest & Voice Deepfakes',
      desc: 'Coercion scripts impersonating police officers over video calls. Sentinel launched Acoustic Fourier Deepfake Transformer models.',
      status: 'ACTIVE DEFENSE',
      icon: <Cpu className="w-4 h-4 text-rose-400" />,
    },
    {
      year: '2026+',
      title: 'Sentinel V4: Graph Neural Autonomous Intercept',
      desc: 'Sub-15ms pre-debit interception across all 28 states with direct 1930 Golden Hour emergency freeze dispatch.',
      status: 'DEPLOYED',
      icon: <Radio className="w-4 h-4 text-emerald-400" />,
    },
  ];

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 text-xs font-mono">
          <Calendar className="w-3.5 h-3.5" />
          <span>India Anti-Scam Evolution Matrix</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          The Sentinel <span className="gradient-text-cyan">Defense Roadmap</span>
        </h2>
        <p className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base">
          How SentinelAI evolved to counteract increasingly complex cyber threats across Indian financial channels.
        </p>
      </div>

      <div className="relative border-l-2 border-slate-800 ml-4 md:ml-32 space-y-8 pl-6 md:pl-10">
        {events.map((e, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline Dot */}
            <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center group-hover:scale-125 transition-transform">
              <div className="w-2 h-2 rounded-full bg-cyan-400" />
            </div>

            <GlassCard variant="default" className="p-5 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-xs font-mono text-cyan-400 font-bold">{e.year}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 w-fit">
                  {e.status}
                </span>
              </div>
              <h3 className="text-base font-bold text-white font-sans flex items-center gap-2">
                {e.icon}
                {e.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">{e.desc}</p>
            </GlassCard>
          </div>
        ))}
      </div>
    </section>
  );
};
