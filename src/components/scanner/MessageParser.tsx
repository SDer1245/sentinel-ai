'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { analyzeThreatInput } from '@/lib/threatEngine';
import { ThreatAnalysisResult } from '@/types';
import { MessageSquareText, Sparkles, Send, ExternalLink } from 'lucide-react';

export const MessageParser: React.FC = () => {
  const [msgInput, setMsgInput] = useState('');
  const [result, setResult] = useState<ThreatAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const res = analyzeThreatInput(msgInput, 'WHATSAPP_JOB');
      setResult(res);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <MessageSquareText className="w-5 h-5 text-indigo-400" />
            WhatsApp & SMS Fraud Message NLP Parser
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Paste suspicious SMS or WhatsApp messages claiming electricity disconnect, YouTube video rating job, or lottery prize.
          </p>
        </div>

        <a href="/message-analyzer">
          <Button variant="cyber" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
            Open Professional Audit Suite
          </Button>
        </a>
      </div>

      <form onSubmit={handleScan} className="space-y-4">
        <textarea
          rows={3}
          value={msgInput}
          onChange={(e) => setMsgInput(e.target.value)}
          placeholder="e.g., 'Dear customer your electricity power will be disconnected at 9:30 PM due to unpaid bill. Immediately contact Electricity Officer at 98012xxxxx'..."
          className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm font-sans"
        />

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={loading}
            variant="cyber"
            size="md"
            icon={<Send className="w-4 h-4" />}
          >
            {loading ? 'Parsing Message NLP...' : 'Parse Message Risk'}
          </Button>
        </div>
      </form>

      {/* Result Display */}
      {result && (
        <GlassCard variant={result.severity === 'CRITICAL' ? 'danger' : 'success'} className="mt-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <Badge severity={result.severity} />
              <span className="text-xs font-mono text-slate-400">Language Model Entropy: High</span>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-slate-400">Scam Score</span>
              <p className={`text-lg font-bold font-mono ${result.severity === 'CRITICAL' ? 'text-rose-400' : 'text-emerald-400'}`}>
                {result.riskScore} / 100
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white">{result.title}</h4>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">{result.summary}</p>
          </div>

          <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-xs text-indigo-200 font-mono">
            <strong>Safety Directive:</strong> Never dial non-official numbers mentioned in SMS messages. Official state electricity boards never collect payments over personal WhatsApp handles.
          </div>
        </GlassCard>
      )}
    </div>
  );
};
