'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Terminal, Copy, Check, Code, Server, Shield, ExternalLink } from 'lucide-react';

export const DeveloperAPI: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [activeLang, setActiveLang] = useState<'typescript' | 'python' | 'curl'>('typescript');

  const codeSnippets = {
    typescript: `import { SentinelAI } from '@sentinel-ai/sdk';

const sentinel = new SentinelAI({
  apiKey: process.env.SENTINEL_API_KEY,
  environment: 'production',
  compliance: 'RBI_CSITE_2023',
});

// Evaluate high-risk UPI transfer before PIN authorization
const riskAssessment = await sentinel.assessUPITransaction({
  vpa: 'cashback-claim@ybl',
  amount: 25000,
  payerDeviceTrust: 0.94,
});

if (riskAssessment.severity === 'CRITICAL') {
  throw new Error(\`Transaction blocked: \${riskAssessment.summary}\`);
}`,
    python: `from sentinel_ai import SentinelClient

client = SentinelClient(
    api_key="sentinel_live_sec_908123...",
    rbi_compliance_mode=True
)

# Evaluate incoming call transcript for digital arrest coercion
result = client.analyze_coercion_script(
    transcript="DCP Narcotics calling, your AADHAAR is linked to seized parcel...",
    audio_sample_url="https://vault.sentinel.in/sample_90.wav"
)

print(f"Risk Score: {result.risk_score} / 100")
print(f"Verdict: {result.severity}")`,
    curl: `curl -X POST https://api.sentinel-ai.in/v1/verify-vpa \\
  -H "Authorization: Bearer sentinel_live_sec_908123..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "vpa": "sbi-kyc-refund@ybl",
    "requested_amount_inr": 15000,
    "channel": "UPI_COLLECT"
  }'`,
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeLang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="developer-api" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Explanation Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono">
            <Terminal className="w-3.5 h-3.5" />
            <span>Bank & Payment Gateway Integration</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Seamless <span className="gradient-text-amber">Fraud Telemetry API</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Integrate SentinelAI directly into mobile banking apps, UPI apps, and payment gateways. Intercept fraudulent transfers at the gateway before funds are debited.
          </p>

          <div className="space-y-3 text-xs font-mono text-slate-300">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Sub-15ms Latency SLA for Core Banking Systems</span>
            </div>
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-cyan-400" />
              <span>NPCI & RBI CSITE Cybersecurity Guideline Compliant</span>
            </div>
          </div>

          <div>
            <a href="/enterprise-analytics">
              <Button variant="cyber" size="md" icon={<ExternalLink className="w-4 h-4" />}>
                Open Enterprise Analytics Suite
              </Button>
            </a>
          </div>
        </div>

        {/* Right Code Block Column */}
        <GlassCard variant="default" className="lg:col-span-7 p-0 overflow-hidden border-slate-800 bg-slate-950">
          
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveLang('typescript')}
                className={`px-3 py-1 rounded text-xs font-mono cursor-pointer ${
                  activeLang === 'typescript' ? 'bg-slate-800 text-cyan-400 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                TypeScript
              </button>
              <button
                onClick={() => setActiveLang('python')}
                className={`px-3 py-1 rounded text-xs font-mono cursor-pointer ${
                  activeLang === 'python' ? 'bg-slate-800 text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Python
              </button>
              <button
                onClick={() => setActiveLang('curl')}
                className={`px-3 py-1 rounded text-xs font-mono cursor-pointer ${
                  activeLang === 'curl' ? 'bg-slate-800 text-amber-400 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                cURL
              </button>
            </div>

            <Button variant="ghost" size="sm" onClick={handleCopy} icon={copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}>
              {copied ? 'Copied!' : 'Copy SDK Code'}
            </Button>
          </div>

          {/* Code Viewer */}
          <div className="p-4 overflow-x-auto">
            <pre className="text-xs font-mono text-slate-200 leading-relaxed">
              <code>{codeSnippets[activeLang]}</code>
            </pre>
          </div>

        </GlassCard>

      </div>
    </section>
  );
};
