'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { FileText, ShieldAlert, Eye, Search, Filter } from 'lucide-react';

export const TransactionHistoryWidget: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'CRITICAL' | 'SAFE'>('ALL');

  const history = [
    { id: 'TX-90812', target: 'rbi-claim-refund@okaxis', category: 'UPI Spoof', amount: '₹ 45,000', risk: 'CRITICAL', score: 98, time: '10:42:15 AM', ip: '185.220.101.4 (Proxy)' },
    { id: 'TX-90811', target: 'Freshmart Groceries (HDFC)', category: 'Merchant VPA', amount: '₹ 420', risk: 'SAFE', score: 2, time: '10:40:02 AM', ip: '49.36.12.180 (Jio)' },
    { id: 'TX-90810', target: 'sbi-kyc-verify.apk', category: 'Malicious APK', amount: 'N/A', risk: 'CRITICAL', score: 99, time: '10:35:48 AM', ip: '103.159.20.11 (Unknown)' },
    { id: 'TX-90809', target: 'Skype Call Transcript (DCP Narcotics)', category: 'Digital Arrest', amount: '₹ 5,00,000', risk: 'CRITICAL', score: 97, time: '10:28:11 AM', ip: '194.26.29.80 (VPN)' },
    { id: 'TX-90808', target: 'Utility Bill Payment (BSES)', category: 'Verified Utility', amount: '₹ 1,850', risk: 'SAFE', score: 4, time: '10:15:30 AM', ip: '115.240.18.9 (Airtel)' },
  ];

  const filtered = history.filter(h => filter === 'ALL' || h.risk === filter);

  return (
    <GlassCard variant="default" className="p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-cyan-400" />
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">NEURAL ANALYSES & TRANSACTION LEDGER</h3>
        </div>

        <div className="flex gap-2">
          {(['ALL', 'CRITICAL', 'SAFE'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                filter === f ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40' : 'bg-slate-950 text-slate-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider">
              <th className="pb-3 px-2">ID & Time</th>
              <th className="pb-3 px-2">Target / Payload</th>
              <th className="pb-3 px-2">Category</th>
              <th className="pb-3 px-2">Amount</th>
              <th className="pb-3 px-2">Risk Score</th>
              <th className="pb-3 px-2 text-right">Verdict</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            {filtered.map((row) => (
              <tr key={row.id} className="hover:bg-slate-900/50 transition-colors">
                <td className="py-3 px-2">
                  <div className="font-bold text-cyan-400">{row.id}</div>
                  <div className="text-[10px] text-slate-500">{row.time}</div>
                </td>
                <td className="py-3 px-2">
                  <div className="font-semibold text-white truncate max-w-xs">{row.target}</div>
                  <div className="text-[10px] text-slate-400">{row.ip}</div>
                </td>
                <td className="py-3 px-2">{row.category}</td>
                <td className="py-3 px-2 font-bold text-slate-200">{row.amount}</td>
                <td className="py-3 px-2 font-bold">
                  <span className={row.score > 80 ? 'text-rose-400' : 'text-emerald-400'}>{row.score} / 100</span>
                </td>
                <td className="py-3 px-2 text-right">
                  <Badge severity={row.risk as any} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
};
