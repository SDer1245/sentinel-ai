'use client';

import React, { useState } from 'react';
import { Bell, Search, RefreshCw, Shield, Download, Check, AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const DashboardHeader: React.FC = () => {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);

  const notifications = [
    { id: '1', title: 'Critical Intercept in Mumbai', desc: 'Prevented ₹14.5L Digital Arrest extortion call.', time: '2m ago', type: 'critical' },
    { id: '2', title: 'New Scam Pattern Detected', desc: 'Fake SBI KYC Update APK variant detected in Delhi-NCR.', time: '12m ago', type: 'warning' },
    { id: '3', title: 'System Health Optimal', desc: 'Sub-15ms inference SLA maintained across all nodes.', time: '1h ago', type: 'info' },
  ];

  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur-xl bg-slate-950/90 border-b border-slate-800 px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      
      {/* Left Title & Status */}
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center group-hover:border-cyan-400 transition-colors">
            <Shield className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white font-mono tracking-tight">Sentinel<span className="text-cyan-400">SOC</span></h1>
            <p className="text-[10px] text-slate-400 font-mono">Autonomous AI Defense Console</p>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Real-Time Defense Active</span>
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="relative w-full sm:max-w-md">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search Threat ID, VPA handle, IP origin, or hash..."
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
      </div>

      {/* Right Controls & Notifications */}
      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        
        {/* Notifications Popover Trigger */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold font-mono flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-4 space-y-3 z-50">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold font-mono text-white">Live Alert Stream</span>
                <button
                  onClick={() => setUnreadCount(0)}
                  className="text-[10px] font-mono text-cyan-400 hover:underline"
                >
                  Mark all read
                </button>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white font-mono">{n.title}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{n.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <Button variant="outline" size="sm" icon={<Download className="w-3.5 h-3.5 text-cyan-400" />}>
          Export SOC Audit
        </Button>
      </div>

    </header>
  );
};
