'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is SentinelAI free to use for all Indian citizens?',
      a: 'Yes, SentinelAI is 100% free and open access for citizens. You can scan UPI VPAs, test suspicious phone call scripts, check APK files, and parse WhatsApp messages without any fee or subscription.',
    },
    {
      q: 'How does SentinelAI detect "Digital Arrest" and fake police calls?',
      a: 'Our neural models analyze high-pressure coercion linguistic patterns (such as demands to remain on Skype, fake CBI/NCB officer authority claims, and demands for money transfers to "RBI verification accounts"). No legitimate law enforcement agency in India has authority to execute a "Digital Arrest" over a video call.',
    },
    {
      q: 'Does SentinelAI store or log my UPI PIN or personal banking details?',
      a: 'Never. SentinelAI operates under strict DPDP Act 2023 differential privacy guidelines. All telemetry processing uses on-device zero-trust encryption. Your UPI PIN and personal banking credentials are never requested, stored, or transmitted.',
    },
    {
      q: 'How does the 1930 Cyber Helpline Golden Hour integration work?',
      a: 'When SentinelAI flags a high-risk fraud incident, it generates an automated, standardized complaint report with timestamps, UPI UTRs, and fraudster numbers. Users can copy this draft directly into the National Cyber Crime Helpline portal (cybercrime.gov.in) or dial 1930 for immediate bank node freezing.',
    },
    {
      q: 'How can banks and fintech apps integrate SentinelAI?',
      a: 'Financial institutions can integrate the Sentinel Enterprise Telemetry API SDK into mobile banking apps, UPI apps, and payment gateways. The API evaluates transactions in sub-15ms latency to block fraudulent collect requests before funds are debited.',
    },
  ];

  return (
    <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Everything You Need to <span className="gradient-text-cyan">Know About SentinelAI</span>
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <GlassCard
              key={idx}
              variant="default"
              className="p-5 cursor-pointer transition-all border-slate-800 hover:border-slate-700"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-sm sm:text-base font-bold text-white font-sans">{faq.q}</h3>
                <ChevronDown className={`w-5 h-5 text-cyan-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
              </div>

              {isOpen && (
                <div className="mt-3 pt-3 border-t border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {faq.a}
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
};
