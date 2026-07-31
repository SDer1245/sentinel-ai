'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { SANDBOX_PAYLOADS } from '@/lib/mockData';
import { Play, RotateCcw, CheckCircle2, AlertOctagon, Terminal } from 'lucide-react';

export const SandboxTester: React.FC = () => {
  const [selectedPayloadIndex, setSelectedPayloadIndex] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [runSuccess, setRunSuccess] = useState(false);

  const payload = SANDBOX_PAYLOADS[selectedPayloadIndex];

  const runSimulation = () => {
    setAnalyzing(true);
    setRunSuccess(false);
    setTimeout(() => {
      setAnalyzing(false);
      setRunSuccess(true);
    }, 700);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-400" />
            Neural Sandbox Telemetry Playground
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Toggle telemetry profiles to witness SentinelAI's multi-layered detection pipeline in action.
          </p>
        </div>

        {/* Payload Preset Selector */}
        <div className="flex gap-2">
          {SANDBOX_PAYLOADS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedPayloadIndex(idx);
                setRunSuccess(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                selectedPayloadIndex === idx
                  ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-300 font-bold'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Payload #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Code / Telemetry Inspect Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left: Input Payload & Network Telemetry */}
        <div className="space-y-3">
          <label className="text-xs font-mono text-slate-400">Sample Ingress Data</label>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 space-y-2">
            <div className="text-cyan-400 font-bold">{payload.name}</div>
            <p className="text-slate-400 italic">"{payload.sampleInput}"</p>
          </div>

          <label className="text-xs font-mono text-slate-400">Network & Graph Telemetry</label>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono space-y-1.5">
            <div className="flex justify-between text-slate-400">
              <span>IP Node Origin:</span>
              <span className="text-white font-bold">{payload.telemetryData.ipOrigin}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Device Trust Score:</span>
              <span className={payload.telemetryData.deviceTrustScore < 50 ? 'text-rose-400' : 'text-emerald-400'}>
                {payload.telemetryData.deviceTrustScore} / 100
              </span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Pattern Entropy:</span>
              <span className="text-cyan-400">{payload.telemetryData.patternEntropy}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Graph Mule Flag:</span>
              <span className={payload.telemetryData.muleGraphConnection ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                {payload.telemetryData.muleGraphConnection ? 'DETECTED (HIGH RISK)' : 'CLEAN'}
              </span>
            </div>
          </div>

          <Button
            variant="cyber"
            size="md"
            className="w-full"
            onClick={runSimulation}
            disabled={analyzing}
            icon={<Play className="w-4 h-4" />}
          >
            {analyzing ? 'Executing Neural Pipeline...' : 'Execute Neural Test'}
          </Button>
        </div>

        {/* Right: Real-time Evaluation Result */}
        <div className="space-y-3">
          <label className="text-xs font-mono text-slate-400">Neural Pipeline Evaluation Output</label>
          
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 min-h-[260px] flex flex-col justify-between">
            {analyzing ? (
              <div className="flex flex-col items-center justify-center h-48 space-y-3">
                <div className="w-8 h-8 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
                <span className="text-xs font-mono text-cyan-400">Running Acoustic Fourier & Graph Analysis...</span>
              </div>
            ) : runSuccess ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <Badge severity={payload.expectedResult} />
                  <span className="text-xs font-mono text-slate-400">Execution Time: 11.2 ms</span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-white font-mono">Verdict Details:</h4>
                  <p className="text-xs text-slate-300">
                    {payload.expectedResult === 'CRITICAL'
                      ? 'Neural Engine flagged high-pressure extortion keywords combined with untrusted proxy IP and mule bank graph connection.'
                      : 'Payload matches benign transaction profile across NPCI verified rails.'}
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-emerald-400">
                  ✔ Pipeline Verdict: {payload.expectedResult === 'CRITICAL' ? 'INTERCEPTED & ISOLATED' : 'CLEARED FOR TRANSACTION'}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-48 text-slate-500 text-xs font-mono text-center">
                <Terminal className="w-8 h-8 mb-2 opacity-50" />
                Press "Execute Neural Test" to run sandbox inference.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
