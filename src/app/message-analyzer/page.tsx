'use client';

import React, { useState } from 'react';
import { MessageChannel, MessageAnalysisReport } from '@/types/message';
import { analyzeMessageText } from '@/lib/messageAnalyzerEngine';
import { AuditReportCard } from '@/components/message/AuditReportCard';
import { CyberBackground } from '@/components/background/CyberBackground';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { MessageSquareText, Mail, MessageCircle, ArrowLeft, Sparkles, Send, FileText } from 'lucide-react';

export default function MessageAnalyzerPage() {
  const [channel, setChannel] = useState<MessageChannel>('SMS');
  const [inputText, setInputText] = useState('');
  const [report, setReport] = useState<MessageAnalysisReport | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const res = analyzeMessageText(inputText, channel);
      setReport(res);
      setLoading(false);
    }, 700);
  };

  const loadSample = (sampleText: string, sampleChannel: MessageChannel) => {
    setChannel(sampleChannel);
    setInputText(sampleText);
    setLoading(true);
    setTimeout(() => {
      const res = analyzeMessageText(sampleText, sampleChannel);
      setReport(res);
      setLoading(false);
    }, 600);
  };

  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      <CyberBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Top Header Navigation */}
        <header className="w-full backdrop-blur-xl bg-slate-950/90 border-b border-slate-800 px-4 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </a>
            <div className="flex items-center gap-2">
              <MessageSquareText className="w-5 h-5 text-indigo-400" />
              <h1 className="text-base font-bold text-white font-mono tracking-tight">Sentinel<span className="text-cyan-400">Message Audit</span></h1>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NLP Social Engineering Parser Active</span>
          </div>
        </header>

        {/* Main Workspace */}
        <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
          
          {/* Header Title */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 text-xs font-mono">
              <FileText className="w-3.5 h-3.5" />
              <span>Multi-Channel Threat Intelligence</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
              AI Cyber Extortion <span className="gradient-text-cyan">& Message Analyzer</span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-400 text-sm">
              Paste suspicious SMS text, WhatsApp messages, or phishing Emails to extract threat vectors, calculate coercion urgency, and generate a downloadable PDF audit report.
            </p>
          </div>

          {/* Channel Selector */}
          <div className="flex justify-center">
            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setChannel('SMS')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  channel === 'SMS' ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40' : 'text-slate-400 hover:text-white'
                }`}
              >
                <MessageSquareText className="w-4 h-4 text-cyan-400" />
                SMS Text
              </button>
              <button
                onClick={() => setChannel('WHATSAPP')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  channel === 'WHATSAPP' ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40' : 'text-slate-400 hover:text-white'
                }`}
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                WhatsApp Message
              </button>
              <button
                onClick={() => setChannel('EMAIL')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  channel === 'EMAIL' ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                Email Payload
              </button>
            </div>
          </div>

          {/* Input Form or Audit Report Display */}
          {report ? (
            <AuditReportCard report={report} onReset={() => setReport(null)} />
          ) : (
            <GlassCard variant="glow" className="p-6 sm:p-8 max-w-3xl mx-auto border-cyan-500/30 space-y-6">
              <form onSubmit={handleAnalyze} className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>Paste {channel} Message Payload</span>
                    <span>Length: {inputText.length} characters</span>
                  </div>

                  <textarea
                    rows={6}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={`Paste ${channel} text here... e.g. 'Dear customer your electricity power will be disconnected at 9:30 PM due to unpaid bill. Immediately contact Electricity Officer at 98012xxxxx...'`}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm font-sans"
                  />
                </div>

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={loading || !inputText.trim()}
                    variant="cyber"
                    size="lg"
                    icon={<Send className="w-4 h-4" />}
                  >
                    {loading ? 'Evaluating Social Engineering Models...' : 'Analyze Message Threat'}
                  </Button>
                </div>
              </form>

              {/* Sample Preset Buttons */}
              <div className="pt-4 border-t border-slate-800 space-y-2">
                <span className="text-xs font-mono text-slate-400">Load Test Samples:</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => loadSample('Dear customer your electricity bill is unpaid. Power disconnected at 9:30 PM tonight. Contact Electricity Officer at 9801234567 immediately.', 'SMS')}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-rose-300 text-xs font-mono hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Electricity Bill Disconnect SMS ⚠️
                  </button>
                  <button
                    onClick={() => loadSample('Earn ₹3000 - ₹5000 daily by liking YouTube videos. Work 30 mins from home. Join Telegram group t.me/parttime_job_rewards now.', 'WHATSAPP')}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-amber-300 text-xs font-mono hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    YouTube Part-Time Job Scam ⚠️
                  </button>
                </div>
              </div>
            </GlassCard>
          )}

        </div>

        <Footer />
      </div>
    </main>
  );
}
