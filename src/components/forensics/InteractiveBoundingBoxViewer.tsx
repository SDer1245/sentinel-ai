'use client';

import React, { useState } from 'react';
import { BoundingBoxRegion } from '@/types/forensics';
import { AlertTriangle, Eye, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface InteractiveBoundingBoxViewerProps {
  appName: string;
  amount: string;
  utr: string;
  timestamp: string;
  regions: BoundingBoxRegion[];
}

export const InteractiveBoundingBoxViewer: React.FC<InteractiveBoundingBoxViewerProps> = ({
  appName,
  amount,
  utr,
  timestamp,
  regions,
}) => {
  const [activeBox, setActiveBox] = useState<BoundingBoxRegion | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-3">
        <span className="flex items-center gap-2 font-bold text-white uppercase tracking-wider">
          <Eye className="w-4 h-4 text-cyan-400" />
          INTERACTIVE FORENSIC MANIPULATION OVERLAY
        </span>
        <span>{regions.length} Forged Regions Highlighted</span>
      </div>

      {/* Screenshot Frame Mockup */}
      <div className="relative w-full max-w-sm mx-auto aspect-[9/16] rounded-3xl bg-slate-900 border-2 border-slate-800 p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
        
        {/* App Header */}
        <div className="text-center space-y-1 border-b border-slate-800 pb-4">
          <span className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-widest">{appName} Payment Successful</span>
          <p className="text-[10px] text-slate-500 font-mono">Paid to Freshmart Retail Store</p>
        </div>

        {/* Amount Center */}
        <div className="text-center space-y-2 my-auto">
          <span className="text-[10px] font-mono text-slate-400">Transaction Amount</span>
          <div className="text-3xl font-extrabold font-mono text-white tracking-tight">{amount}</div>
        </div>

        {/* Details Footer */}
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-[11px] font-mono text-slate-300">
          <div className="flex justify-between">
            <span>UPI Ref / UTR:</span>
            <span className="text-rose-400 font-bold">{utr.split(' ')[0]}</span>
          </div>
          <div className="flex justify-between">
            <span>Time:</span>
            <span>{timestamp}</span>
          </div>
        </div>

        {/* Highlighted Red Bounding Boxes */}
        {regions.map((box) => (
          <div
            key={box.id}
            onClick={() => setActiveBox(box)}
            style={{
              top: `${box.y}%`,
              left: `${box.x}%`,
              width: `${box.width}%`,
              height: `${box.height}%`,
            }}
            className="absolute rounded-lg border-2 border-rose-500 bg-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.5)] animate-pulse cursor-pointer group z-20 flex items-center justify-center"
          >
            <span className="text-[9px] font-mono font-bold bg-rose-950 text-rose-300 px-1 rounded border border-rose-500/50">
              ⚠️ {box.label}
            </span>

            {/* Hover Tooltip */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-48 p-2.5 rounded-xl bg-slate-950 border border-rose-500 text-[10px] font-mono text-rose-200 shadow-2xl z-30 pointer-events-none">
              <strong className="block text-rose-400 font-bold mb-0.5">{box.label}:</strong>
              {box.reason}
            </div>
          </div>
        ))}

      </div>

      {/* Selected Box Explanation Card */}
      {activeBox && (
        <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs font-mono space-y-1">
          <span className="font-bold text-rose-300">Selected Marker: {activeBox.label}</span>
          <p className="text-slate-300 font-sans">{activeBox.reason}</p>
        </div>
      )}
    </div>
  );
};
