'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { AISecurityIllustration } from '@/components/illustrations/AISecurityIllustration';
import { AlertTriangle, ShieldAlert, PhoneOff, Lock, UserX, FileWarning } from 'lucide-react';

export const ChallengeSection: React.FC = () => {
  const challenges = [
    {
      title: 'Digital Arrest & Police Extortion',
      description: 'Scammers impersonate CBI, NCB, or Customs officers over Skype video calls, placing victims under illegal coercion to transfer life savings.',
      icon: <PhoneOff className="w-5 h-5 text-rose-400" />,
    },
    {
      title: 'AI Voice Cloning & Deepfakes',
      description: 'Cloning a relative or executive voice in under 3 seconds to orchestrate emergency distress fund transfers.',
      icon: <UserX className="w-5 h-5 text-amber-400" />,
    },
    {
      title: 'Fake Soundbox & UPI Collect Traps',
      description: 'Misleading VPA handles and collect requests tricking users into entering their UPI PIN under the guise of receiving refunds.',
      icon: <ShieldAlert className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: 'Malicious Trojan Banking APKs',
      description: 'Fake electricity bill and SBI KYC update APK files that quietly steal SMS OTPs and control mobile devices.',
      icon: <FileWarning className="w-5 h-5 text-indigo-400" />,
    },
  ];

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Challenge Explanation */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>The ₹10,000+ Crore Crisis in India</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Traditional Bank Security <br />
            <span className="text-rose-400">Can't Stop Psychological Coercion</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Conventional 2FA and OTPs protect against password theft, but they fail when fraudsters manipulate the account holder directly using deepfakes, fake legal threats, and high-pressure scripts.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {challenges.map((c, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 w-fit">{c.icon}</div>
                <h3 className="text-sm font-bold text-white font-sans">{c.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: AI Security 3D Illustration */}
        <div className="lg:col-span-6 flex justify-center">
          <AISecurityIllustration />
        </div>

      </div>
    </section>
  );
};
