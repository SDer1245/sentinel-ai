'use client';

import React, { useState, useEffect } from 'react';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { SecurityScoreWidget } from '@/components/dashboard/SecurityScoreWidget';
import { AISuggestionsWidget } from '@/components/dashboard/AISuggestionsWidget';
import { FraudAnalyticsWidget } from '@/components/dashboard/FraudAnalyticsWidget';
import { RiskDistributionWidget } from '@/components/dashboard/RiskDistributionWidget';
import { RecentAnalysesWidget } from '@/components/dashboard/RecentAnalysesWidget';
import { TransactionHistoryWidget } from '@/components/dashboard/TransactionHistoryWidget';
import { ThreatRadar } from '@/components/radar/ThreatRadar';
import { LoadingSkeleton } from '@/components/dashboard/LoadingSkeleton';
import { CyberBackground } from '@/components/background/CyberBackground';
import { Footer } from '@/components/layout/Footer';
import { Shield, Sparkles, Activity } from 'lucide-react';

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      <CyberBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        <DashboardHeader />

        <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
          
          {/* Dashboard Intro Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight">NATIONAL AI DEFENSE COMMAND CONSOLE</h2>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-1">
                Sub-Second Telemetry Monitoring • 28 Indian States Sync Active
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a href="/" className="text-xs font-mono text-cyan-400 hover:underline">
                ← Back to Landing Page
              </a>
            </div>
          </div>

          {loading ? (
            <LoadingSkeleton />
          ) : (
            <div className="space-y-8">
              {/* Row 1: Security Score & AI Directives */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-6">
                  <SecurityScoreWidget />
                </div>
                <div className="lg:col-span-6">
                  <AISuggestionsWidget />
                </div>
              </div>

              {/* Row 2: Analytics & Risk Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7">
                  <FraudAnalyticsWidget />
                </div>
                <div className="lg:col-span-5">
                  <RiskDistributionWidget />
                </div>
              </div>

              {/* Row 3: Threat Map Radar & Stream */}
              <ThreatRadar />

              {/* Row 4: Recent AI Threat Diagnostics */}
              <RecentAnalysesWidget />

              {/* Row 5: Transaction & Analysis Ledger */}
              <TransactionHistoryWidget />
            </div>
          )}

        </div>

        <Footer />
      </div>
    </main>
  );
}
