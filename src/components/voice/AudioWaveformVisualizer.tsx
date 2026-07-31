'use client';

import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, Activity } from 'lucide-react';

interface AudioWaveformVisualizerProps {
  duration?: string;
  isPlaying?: boolean;
}

export const AudioWaveformVisualizer: React.FC<AudioWaveformVisualizerProps> = ({
  duration = '00:45',
  isPlaying: externalIsPlaying = false,
}) => {
  const [playing, setPlaying] = useState(externalIsPlaying);

  // Generate 40 random waveform height bars
  const bars = Array.from({ length: 42 }).map((_, i) => Math.floor(Math.sin(i * 0.4) * 35 + 45));

  return (
    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-cyan-400" />
          <span>ACOUSTIC FOURIER SPECTRAL WAVEFORM</span>
        </div>
        <span>Duration: {duration}</span>
      </div>

      {/* Waveform Bars & Playhead Container */}
      <div className="relative h-20 flex items-center justify-between gap-1 px-2 py-3 bg-slate-900/80 rounded-xl overflow-hidden border border-slate-800">
        
        {/* Animated Scanning Laser */}
        {playing && (
          <div className="absolute inset-y-0 w-1 bg-cyan-400 shadow-[0_0_15px_#06b6d4] animate-scan-line z-20" />
        )}

        {/* Waveform Bars */}
        {bars.map((h, i) => (
          <div
            key={i}
            style={{ height: `${playing ? Math.max(15, (h * Math.random() * 1.2).toFixed(0)) : h}%` }}
            className={`flex-1 rounded-full transition-all duration-150 ${
              i < 18 ? 'bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.4)]' : 'bg-slate-700'
            }`}
          />
        ))}
      </div>

      {/* Play Controls */}
      <div className="flex items-center justify-between text-xs font-mono">
        <button
          onClick={() => setPlaying(!playing)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400 text-cyan-300 hover:bg-cyan-500/30 transition-colors cursor-pointer font-bold"
        >
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span>{playing ? 'Pause Audio Analysis' : 'Play Audio Stream'}</span>
        </button>

        <span className="text-slate-400">Sample Rate: 44.1 kHz • 24-bit Mono</span>
      </div>
    </div>
  );
};
