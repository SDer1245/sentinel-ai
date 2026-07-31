'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { CyberBackground } from '@/components/background/CyberBackground';
import { HeroSection } from '@/components/hero/HeroSection';
import { PartnersLogos } from '@/components/sections/PartnersLogos';
import { ThreatStats } from '@/components/hero/ThreatStats';
import { ChallengeSection } from '@/components/sections/ChallengeSection';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { ScannerSuite } from '@/components/scanner/ScannerSuite';
import { ThreatRadar } from '@/components/radar/ThreatRadar';
import { ShieldEngine } from '@/components/engine/ShieldEngine';
import { TimelineSection } from '@/components/sections/TimelineSection';
import { DeveloperAPI } from '@/components/enterprise/DeveloperAPI';
import { ComparisonTable } from '@/components/sections/ComparisonTable';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQSection } from '@/components/sections/FAQSection';
import { GoldenHour } from '@/components/emergency/GoldenHour';
import { Footer } from '@/components/layout/Footer';
import { FloatingAssistantLauncher } from '@/components/assistant/FloatingAssistantLauncher';

// Dashboard & Enterprise Widgets for Unified View
import { SecurityScoreWidget } from '@/components/dashboard/SecurityScoreWidget';
import { AISuggestionsWidget } from '@/components/dashboard/AISuggestionsWidget';
import { FraudAnalyticsWidget } from '@/components/dashboard/FraudAnalyticsWidget';
import { RiskDistributionWidget } from '@/components/dashboard/RiskDistributionWidget';
import { RecentAnalysesWidget } from '@/components/dashboard/RecentAnalysesWidget';
import { TransactionHistoryWidget } from '@/components/dashboard/TransactionHistoryWidget';

import { MonthlyTrendsChart } from '@/components/enterprise/MonthlyTrendsChart';
import { ThreatCategoryPieChart } from '@/components/enterprise/ThreatCategoryPieChart';
import { GeographicDistributionWidget } from '@/components/enterprise/GeographicDistributionWidget';
import { AIPredictionsWidget } from '@/components/enterprise/AIPredictionsWidget';
import { EnterpriseRecommendations } from '@/components/enterprise/EnterpriseRecommendations';

import { Shield, LayoutDashboard, Building2, Sparkles } from 'lucide-react';

export default function Home() {
  const [activePortal, setActivePortal] = useState<'citizen' | 'dashboard' | 'enterprise'>('citizen');

  return (
    <main className="relative min-h-screen flex flex-col bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Animated Cyber Background Canvas */}
      <CyberBackground />

      {/* Floating AI Safety Assistant Widget */}
      <FloatingAssistantLauncher />

      {/* Main Header & Navbar */}
      <Navbar activePortal={activePortal} onPortalChange={setActivePortal} />

      {/* Unified 3-in-1 Top Switcher Bar */}
      <section className="relative z-20 bg-slate-950/90 border-b border-slate-800/80 py-3.5 px-4 sm:px-8 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>UNIFIED PLATFORM MODE: <strong className="text-white uppercase">{activePortal} PORTAL ACTIVE</strong></span>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
            <button
              onClick={() => setActivePortal('citizen')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                activePortal === 'citizen'
                  ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              1. Citizen Safety
            </button>

            <button
              onClick={() => setActivePortal('dashboard')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                activePortal === 'dashboard'
                  ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-indigo-400" />
              2. SOC Dashboard
            </button>

            <button
              onClick={() => setActivePortal('enterprise')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                activePortal === 'enterprise'
                  ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
              3. Enterprise Suite
            </button>
          </div>
        </div>
      </section>

      {/* Main Unified Workspace */}
      <div className="relative z-10 space-y-4">
        
        {/* PORTAL 1: Citizen Safety & Interactive Diagnostic Suite */}
        {activePortal === 'citizen' && (
          <div className="space-y-4">
            <HeroSection />
            <PartnersLogos />
            <ThreatStats />
            <ChallengeSection />
            <HowItWorks />
            <ScannerSuite />
            <ThreatRadar />
            <ShieldEngine />
            <TimelineSection />
            <DeveloperAPI />
            <ComparisonTable />
            <Testimonials />
            <FAQSection />
            <GoldenHour />
          </div>
        )}

        {/* PORTAL 2: SOC AI Command Dashboard & Security Console */}
        {activePortal === 'dashboard' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-extrabold font-mono text-white">SOC COMMAND SAFETY CONSOLE</h2>
              <p className="text-xs font-mono text-slate-400">Real-Time Threat Intelligence & Active Neural Defense Metrics</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6">
                <SecurityScoreWidget />
              </div>
              <div className="lg:col-span-6">
                <AISuggestionsWidget />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7">
                <FraudAnalyticsWidget />
              </div>
              <div className="lg:col-span-5">
                <RiskDistributionWidget />
              </div>
            </div>

            <ThreatRadar />
            <RecentAnalysesWidget />
            <TransactionHistoryWidget />
            <GoldenHour />
          </div>
        )}

        {/* PORTAL 3: Enterprise Cyber Fraud Analytics Suite & Bank APIs */}
        {activePortal === 'enterprise' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-extrabold font-mono text-white">ENTERPRISE TELEMETRY & BANK APIS</h2>
              <p className="text-xs font-mono text-slate-400">Institutional Fraud Intelligence, Monthly Trends & RBI Compliance</p>
            </div>

            <MonthlyTrendsChart />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5">
                <ThreatCategoryPieChart />
              </div>
              <div className="lg:col-span-7">
                <GeographicDistributionWidget />
              </div>
            </div>

            <AIPredictionsWidget />
            <DeveloperAPI />
            <EnterpriseRecommendations />
            <GoldenHour />
          </div>
        )}

        <Footer />
      </div>
    </main>
  );
}
