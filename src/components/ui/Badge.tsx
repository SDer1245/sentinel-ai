import React from 'react';
import { ThreatSeverity } from '@/types';
import { cn } from '@/lib/utils';
import { ShieldAlert, ShieldCheck, AlertTriangle, Info } from 'lucide-react';

interface BadgeProps {
  severity: ThreatSeverity;
  label?: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ severity, label, className }) => {
  const config = {
    CRITICAL: {
      bg: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
      icon: <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />,
      defaultText: 'CRITICAL RISK',
    },
    HIGH: {
      bg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
      icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />,
      defaultText: 'HIGH RISK',
    },
    MEDIUM: {
      bg: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400',
      icon: <AlertTriangle className="w-3.5 h-3.5 text-yellow-400" />,
      defaultText: 'MEDIUM RISK',
    },
    LOW: {
      bg: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
      icon: <Info className="w-3.5 h-3.5 text-blue-400" />,
      defaultText: 'LOW RISK',
    },
    SAFE: {
      bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
      icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />,
      defaultText: 'VERIFIED SAFE',
    },
  };

  const current = config[severity];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium border backdrop-blur-md',
        current.bg,
        className
      )}
    >
      {current.icon}
      <span>{label || current.defaultText}</span>
    </span>
  );
};
