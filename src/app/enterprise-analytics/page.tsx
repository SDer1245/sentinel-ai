'use client';

import React from 'react';
import { MonthlyTrendsChart } from '@/components/enterprise/MonthlyTrendsChart';
import { ThreatCategoryPieChart } from '@/components/enterprise/ThreatCategoryPieChart';
import { GeographicDistributionWidget } from '@/components/enterprise/GeographicDistributionWidget';
import { AIPredictionsWidget } from '@/components/enterprise/AIPredictionsWidget';
import { EnterpriseRecommendations } from '@/components/enterprise/EnterpriseRecommendations';
import { CyberBackground } from '@/components/background/CyberBackground';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { BarChart3, ArrowLeft, Sparkles, Building2, Download, ShieldCheck } from 'lucide-react';

export default function EnterpriseAnalyticsPage() {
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
              <BarChart3 className="w-5 h-5 text-amber-400" />
              <h1 className="text-base font-bold text-white font-mono tracking-tight">Sentinel<span className="text-cyan-400">Enterprise Intelligence</span></h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="cyber" size="sm" onClick={() => window.print()} icon={<Download className="w-4 h-4" />}>
              Export Executive Analytics Report
            </Button>
          </div>
        </header>

        {/* Main Workspace */}
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
          
          {/* Header Title */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-amber-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>National Fraud Telemetry & Risk Intelligence</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-mono tracking-tight">
              Enterprise Cyber Fraud <span className="gradient-text-amber">Analytics Suite</span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-400 text-sm">
              Comprehensive telemetry intelligence aggregating 4.85M threat models across 28 Indian states. Monthly fraud trends, category distributions, state heatmaps, and predictive AI risk forecasts.
            </p>
          </div>

          {/* Row 1: Monthly Trends Bar Chart */}
          <MonthlyTrendsChart />

          {/* Row 2: Threat Category Pie & Regional Geographic Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <ThreatCategoryPieChart />
            </div>
            <div className="lg:col-span-7">
              <GeographicDistributionWidget />
            </div>
          </div>

          {/* Row 3: AI Risk Predictions */}
          <AIPredictionsWidget />

          {/* Row 4: Security & RBI Compliance Directives */}
          <EnterpriseRecommendations />

        </div>

        <Footer />
      </div>
    </main>
  );
}
