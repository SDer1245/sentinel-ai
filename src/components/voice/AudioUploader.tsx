'use client';

import React, { useState } from 'react';
import { Upload, Mic, Volume2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface AudioUploaderProps {
  onAudioSelect: (fileName: string, sampleType?: string) => void;
}

export const AudioUploader: React.FC<AudioUploaderProps> = ({ onAudioSelect }) => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file.name);
      setTimeout(() => onAudioSelect(file.name), 600);
    }
  };

  const handlePresetSelect = (sampleType: string, label: string) => {
    setSelectedFile(`${label}.wav`);
    setTimeout(() => onAudioSelect(`${label}.wav`, sampleType), 500);
  };

  return (
    <div className="space-y-4">
      {/* File Drag & Drop Dropzone */}
      <div className="relative border-2 border-dashed border-slate-800 hover:border-cyan-500/50 rounded-2xl p-8 text-center space-y-3 bg-slate-950/60 transition-all cursor-pointer group">
        <input
          type="file"
          accept="audio/*"
          onChange={handleFileChange}
          className="absolute inset-0 opacity-0 cursor-pointer z-10"
        />

        <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Volume2 className="w-7 h-7 text-cyan-400" />
        </div>

        <div>
          <h4 className="text-sm font-bold text-white font-mono">Upload Voice Recording / Audio File</h4>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            {selectedFile ? `Loaded File: ${selectedFile}` : 'Drag & drop call audio (MP3, WAV, M4A, OGG) or click to browse'}
          </p>
        </div>

        {selectedFile && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-xs font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Analyzing Acoustic Fourier Spectrum...</span>
          </div>
        )}
      </div>

      {/* Preset Call Samples */}
      <div className="space-y-2 text-center">
        <span className="text-xs font-mono text-slate-400">Or Test Sample Call Recordings:</span>
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => handlePresetSelect('otp', 'Bank_Manager_OTP_Scam_Call')}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-rose-300 text-xs font-mono hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Bank OTP Extortion Call ⚠️
          </button>
          <button
            type="button"
            onClick={() => handlePresetSelect('arrest', 'CBI_Digital_Arrest_Call')}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-amber-300 text-xs font-mono hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Digital Arrest Skype Call ⚠️
          </button>
          <button
            type="button"
            onClick={() => handlePresetSelect('deepfake', 'AI_Voice_Cloning_Kin_Call')}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-indigo-300 text-xs font-mono hover:bg-slate-800 transition-colors cursor-pointer"
          >
            AI Voice Deepfake Kin Call ⚠️
          </button>
        </div>
      </div>
    </div>
  );
};
