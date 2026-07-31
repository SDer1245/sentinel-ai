'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { PhoneCall, AlertTriangle, ShieldAlert, CheckSquare, FileText, Lock, RefreshCw } from 'lucide-react';

export const GoldenHour: React.FC = () => {
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);

  const checklist = [
    { title: 'Call 1930 Cyber Crime Helpline Immediately', desc: 'Reporting within the first 1-2 hours (Golden Hour) enables bank cyber nodes to freeze fraudulent recipient accounts before cash-out.' },
    { title: 'Block SIM & Freeze Banking Access', desc: 'Contact your telecom provider and bank emergency hotlines to disable NetBanking and UPI transactions.' },
    { title: 'Preserve Call Logs & Transaction IDs', desc: 'Screenshot WhatsApp messages, UPI UTR numbers, caller numbers, and phishing URLs for formal police evidence.' },
    { title: 'File Official Complaint on cybercrime.gov.in', desc: 'Log formal complaint with generated complaint reference number to get official FIR status.' },
  ];

  const toggleCheck = (idx: number) => {
    if (checkedSteps.includes(idx)) {
      setCheckedSteps(checkedSteps.filter((i) => i !== idx));
    } else {
      setCheckedSteps([...checkedSteps, idx]);
    }
  };

  return (
    <section id="emergency-response" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <GlassCard variant="danger" className="p-8 sm:p-10 border-rose-500/40 relative overflow-hidden">
        
        {/* Glow Background */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-mono">
              <AlertTriangle className="w-4 h-4 text-rose-400 animate-bounce" />
              <span>Victim Golden Hour Protocol</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Scam Victim Emergency <br />
              <span className="text-rose-400">1930 Cyber Lockdown</span>
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed">
              If you have transferred funds to a fraudster or fallen victim to a Digital Arrest scam, immediate action within the <strong>Golden Hour</strong> can save your funds.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a href="tel:1930" className="w-full sm:w-auto">
                <Button variant="danger" size="lg" className="w-full" icon={<PhoneCall className="w-5 h-5 animate-pulse" />}>
                  Call 1930 Cyber Helpline Now
                </Button>
              </a>
              <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full" icon={<FileText className="w-5 h-5 text-cyan-400" />}>
                  File National Complaint
                </Button>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Checklist */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
              Golden Hour Lockdown Checklist ({checkedSteps.length} / {checklist.length} Completed)
            </h3>

            {checklist.map((item, idx) => {
              const isDone = checkedSteps.includes(idx);
              return (
                <div
                  key={idx}
                  onClick={() => toggleCheck(idx)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                    isDone
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                      : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => {}}
                    className="mt-1 h-4 w-4 rounded border-slate-700 text-rose-500 focus:ring-rose-500 bg-slate-900"
                  />
                  <div>
                    <h4 className="text-xs font-bold font-mono text-white">{item.title}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </GlassCard>
    </section>
  );
};
