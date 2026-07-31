'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Quote, Star, ShieldCheck } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "SentinelAI's Acoustic Deepfake Transformer flagged a sophisticated voice clone claiming to be my son in distress. It saved our family ₹8 Lakhs within 45 seconds.",
      author: "Rajesh K. Sharma",
      role: "Senior Business Consultant, Mumbai",
      location: "Mumbai, Maharashtra",
      rating: 5,
    },
    {
      quote: "Integrating Sentinel's GNN Mule Tracer into our payment gateway reduced fraudulent collect requests by 84% across our high-volume UPI merchant routes.",
      author: "Priya Sundaram",
      role: "VP Risk & Compliance, Payment Gateway",
      location: "Bengaluru, Karnataka",
      rating: 5,
    },
    {
      quote: "During a high-pressure Digital Arrest Skype call, Sentinel's coercion analyzer gave me the confidence to disconnect and immediately dial 1930. A lifesaving tool.",
      author: "Dr. Ananya Mukherjee",
      role: "Professor of Medicine",
      location: "Kolkata, West Bengal",
      rating: 5,
    },
  ];

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Verified Citizen & Enterprise Reviews</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Trusted by <span className="gradient-text-cyan">Millions Across India</span>
        </h2>
        <p className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base">
          Read how SentinelAI intercept models have protected citizens and financial institutions from complex cyber extortion.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, idx) => (
          <GlassCard key={idx} variant="default" className="space-y-4 flex flex-col justify-between p-6">
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">"{t.quote}"</p>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold text-white font-mono">{t.author}</h4>
              <p className="text-[11px] text-cyan-400 font-mono">{t.role}</p>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5">{t.location}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};
