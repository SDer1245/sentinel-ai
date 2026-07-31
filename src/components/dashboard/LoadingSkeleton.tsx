'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
      {Array.from({ length: 6 }).map((_, i) => (
        <GlassCard key={i} variant="default" className="h-48 flex flex-col justify-between p-6">
          <div className="space-y-3">
            <div className="h-4 w-1/3 bg-slate-800 rounded-md" />
            <div className="h-8 w-2/3 bg-slate-800/80 rounded-md" />
            <div className="h-3 w-full bg-slate-800/50 rounded-md" />
          </div>
          <div className="h-10 w-full bg-slate-800/60 rounded-xl" />
        </GlassCard>
      ))}
    </div>
  );
};
