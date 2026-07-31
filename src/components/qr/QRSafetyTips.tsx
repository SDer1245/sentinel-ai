'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { ShieldCheck, AlertTriangle, QrCode, Lock, Volume2 } from 'lucide-react';

export const QRSafetyTips: React.FC = () => {
  const tips = [
    {
      title: 'UPI PIN = Debit Money Always',
      desc: 'Entering your UPI PIN NEVER credits money to your bank. Receiving money does NOT require entering any PIN.',
      icon: <Lock className="w-4 h-4 text-cyan-400" />,
    },
    {
      title: 'Listen for Soundbox Audio Confirmation',
      desc: 'Always wait for the physical merchant soundbox (Paytm, PhonePe, BharatPe) audio confirmation before leaving the shop.',
      icon: <Volume2 className="w-4 h-4 text-amber-400" />,
    },
    {
      title: 'Verify VPA Merchant Handle Name',
      desc: 'Inspect the payee name on your payment screen. Fraud VPAs often use names like "rbi-refund" or "customer-care-help".',
      icon: <QrCode className="w-4 h-4 text-emerald-400" />,
    },
  ];

  return (
    <GlassCard variant="default" className="p-6 space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <ShieldCheck className="w-5 h-5 text-emerald-400" />
        <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">ESSENTIAL QR & UPI SAFETY TIPS</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tips.map((t, idx) => (
          <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs">
            <div className="flex items-center gap-2 font-bold text-white font-mono">
              {t.icon}
              <span>{t.title}</span>
            </div>
            <p className="text-slate-400 leading-relaxed font-sans">{t.desc}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
