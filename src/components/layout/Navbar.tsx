'use client';

import React, { useState } from 'react';
import { Shield, PhoneCall, Terminal, Radio, Cpu, Menu, X, LayoutDashboard, Building2, MessageSquareText, QrCode, FileImage, Globe, Mic } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface NavbarProps {
  activePortal?: 'citizen' | 'dashboard' | 'enterprise';
  onPortalChange?: (portal: 'citizen' | 'dashboard' | 'enterprise') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePortal = 'citizen', onPortalChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);

  const specializedTools = [
    { name: 'QR Code Auditor', href: '/qr-scanner', icon: <QrCode className="w-4 h-4 text-cyan-400" /> },
    { name: 'Message Extortion Analyzer', href: '/message-analyzer', icon: <MessageSquareText className="w-4 h-4 text-indigo-400" /> },
    { name: 'Voice Deepfake Detector', href: '/voice-detector', icon: <Mic className="w-4 h-4 text-rose-400" /> },
    { name: 'Screenshot Forgery Inspector', href: '/screenshot-forensics', icon: <FileImage className="w-4 h-4 text-amber-400" /> },
    { name: 'Phishing URL Domain Radar', href: '/url-analyzer', icon: <Globe className="w-4 h-4 text-emerald-400" /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/90 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-500/40 group-hover:border-cyan-400 transition-colors">
            <Shield className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute inset-0 rounded-xl bg-cyan-400/10 blur-md group-hover:bg-cyan-400/20 transition-all" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-white font-sans">Sentinel<span className="text-cyan-400">AI</span></span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded">3-IN-1 UNIFIED</span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono tracking-wide">India's AI Financial Defense</p>
          </div>
        </a>

        {/* Center 3-in-1 Portal Switcher Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-full border border-slate-800 shadow-inner">
          <button
            onClick={() => onPortalChange?.('citizen')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-full transition-all cursor-pointer ${
              activePortal === 'citizen'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/50 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            Citizen Portal
          </button>

          <button
            onClick={() => onPortalChange?.('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-full transition-all cursor-pointer ${
              activePortal === 'dashboard'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/50 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-indigo-400" />
            SOC Dashboard
          </button>

          <button
            onClick={() => onPortalChange?.('enterprise')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-full transition-all cursor-pointer ${
              activePortal === 'enterprise'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/50 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            Enterprise Suite
          </button>
        </nav>

        {/* Right Tools & Emergency Actions */}
        <div className="hidden md:flex items-center gap-3">
          
          {/* Specialized Tools Dropdown */}
          <div className="relative">
            <button
              onClick={() => setToolsDropdownOpen(!toolsDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <span>AI Tools ({specializedTools.length})</span>
            </button>

            {toolsDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-2 space-y-1 z-50">
                {specializedTools.map((t) => (
                  <a
                    key={t.name}
                    href={t.href}
                    onClick={() => setToolsDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    {t.icon}
                    <span>{t.name}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="/assistant">
            <Button variant="cyber" size="sm" icon={<MessageSquareText className="w-3.5 h-3.5" />}>
              AI Assistant
            </Button>
          </a>

          <a href="#emergency-response">
            <Button variant="danger" size="sm" icon={<PhoneCall className="w-3.5 h-3.5" />}>
              1930
            </Button>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center gap-2">
          <a href="/assistant">
            <Button variant="cyber" size="sm" icon={<MessageSquareText className="w-3.5 h-3.5" />}>
              AI Assistant
            </Button>
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900 border border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/98 border-b border-slate-800 px-4 py-4 space-y-3 backdrop-blur-2xl">
          <div className="grid grid-cols-3 gap-2 pb-3 border-b border-slate-800">
            <button
              onClick={() => { onPortalChange?.('citizen'); setMobileMenuOpen(false); }}
              className="p-2 rounded-xl text-[11px] font-mono font-bold bg-slate-900 border border-slate-800 text-cyan-400"
            >
              Citizen
            </button>
            <button
              onClick={() => { onPortalChange?.('dashboard'); setMobileMenuOpen(false); }}
              className="p-2 rounded-xl text-[11px] font-mono font-bold bg-slate-900 border border-slate-800 text-indigo-400"
            >
              SOC
            </button>
            <button
              onClick={() => { onPortalChange?.('enterprise'); setMobileMenuOpen(false); }}
              className="p-2 rounded-xl text-[11px] font-mono font-bold bg-slate-900 border border-slate-800 text-amber-400"
            >
              Enterprise
            </button>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase px-2">Specialized AI Tools</span>
            {specializedTools.map((t) => (
              <a
                key={t.name}
                href={t.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-mono text-slate-300 hover:bg-slate-900"
              >
                {t.icon}
                <span>{t.name}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
