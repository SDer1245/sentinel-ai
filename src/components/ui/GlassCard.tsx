import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glow' | 'danger' | 'success';
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  variant = 'default',
  hoverEffect = true,
  ...props
}) => {
  const variantStyles = {
    default: 'bg-slate-900/60 border-slate-800/80',
    glow: 'bg-slate-900/70 border-cyan-500/30 shadow-[0_0_30px_-10px_rgba(6,182,212,0.15)]',
    danger: 'bg-rose-950/30 border-rose-500/30 shadow-[0_0_30px_-10px_rgba(244,63,94,0.15)]',
    success: 'bg-emerald-950/30 border-emerald-500/30 shadow-[0_0_30px_-10px_rgba(16,185,129,0.15)]',
  };

  return (
    <div
      className={cn(
        'rounded-2xl border backdrop-blur-xl transition-all duration-300 p-6',
        variantStyles[variant],
        hoverEffect && 'glass-card-hover',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
