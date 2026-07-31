'use client';

import React from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';

export const FloatingAssistantLauncher: React.FC = () => {
  return (
    <a
      href="/assistant"
      className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center gap-2 group cursor-pointer border border-cyan-400/50"
    >
      <div className="relative">
        <MessageSquare className="w-6 h-6 text-white" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
      </div>
      <span className="hidden sm:inline-block text-xs font-mono font-bold tracking-wide pr-1">
        AI Safety Assistant
      </span>
    </a>
  );
};
