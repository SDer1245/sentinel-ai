'use client';

import React from 'react';
import { ShieldCheck, Building2, Landmark, Radio, Lock } from 'lucide-react';

export const PartnersLogos: React.FC = () => {
  const partners = [
    { name: 'NPCI UPI Sandbox', label: 'UPI Protocol Integration' },
    { name: '1930 Cyber Helpline', label: 'Golden Hour Node' },
    { name: 'CERT-In Telemetry', label: 'National Malware Feed' },
    { name: 'RBI CSITE Guidelines', label: 'Compliance Partner' },
    { name: 'DPDP Act 2023 Enclave', label: 'Zero-Storage Privacy' },
    { name: 'Razorpay & Cashfree', label: 'Merchant Gateway SDK' },
  ];

  return (
    <section className="py-12 border-y border-slate-900 bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-mono text-slate-400 uppercase tracking-widest mb-8">
          INTEGRATED ACROSS INDIA'S CYBERSECURITY & BANKING ECOSYSTEM
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-cyan-500/30 text-center space-y-1 transition-all"
            >
              <h4 className="text-xs font-bold font-mono text-slate-200">{p.name}</h4>
              <p className="text-[10px] text-slate-400 font-mono">{p.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
