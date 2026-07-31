'use client';

import React, { useState } from 'react';
import { Upload, FileImage, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ScreenshotUploaderProps {
  onImageSelect: (fileName: string, sampleType?: string) => void;
}

export const ScreenshotUploader: React.FC<ScreenshotUploaderProps> = ({ onImageSelect }) => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file.name);
      setTimeout(() => onImageSelect(file.name), 600);
    }
  };

  const handlePresetSelect = (sampleType: string, label: string) => {
    setSelectedFile(`${label}.jpg`);
    setTimeout(() => onImageSelect(`${label}.jpg`, sampleType), 500);
  };

  return (
    <div className="space-y-4">
      {/* File Drag & Drop Dropzone */}
      <div className="relative border-2 border-dashed border-slate-800 hover:border-cyan-500/50 rounded-2xl p-8 text-center space-y-3 bg-slate-950/60 transition-all cursor-pointer group">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="absolute inset-0 opacity-0 cursor-pointer z-10"
        />

        <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center group-hover:scale-110 transition-transform">
          <FileImage className="w-7 h-7 text-cyan-400" />
        </div>

        <div>
          <h4 className="text-sm font-bold text-white font-mono">Upload Payment Screenshot Image</h4>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            {selectedFile ? `Loaded File: ${selectedFile}` : 'Drag & drop payment receipt (PNG, JPG, WebP) or click to browse'}
          </p>
        </div>

        {selectedFile && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-xs font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Performing OCR & ELA Layer Inspection...</span>
          </div>
        )}
      </div>

      {/* Preset Payment Samples */}
      <div className="space-y-2 text-center">
        <span className="text-xs font-mono text-slate-400">Or Test Preset Payment Screenshots:</span>
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => handlePresetSelect('fake', 'Fake_GPay_15000_Payment')}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-rose-300 text-xs font-mono hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Fake GPay ₹15,000 Screenshot ⚠️
          </button>
          <button
            type="button"
            onClick={() => handlePresetSelect('fake', 'Fake_Paytm_Soundbox_Receipt')}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-amber-300 text-xs font-mono hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Fake Paytm Soundbox Screenshot ⚠️
          </button>
          <button
            type="button"
            onClick={() => handlePresetSelect('verified', 'Verified_HDFC_Receipt')}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-emerald-300 text-xs font-mono hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Verified HDFC Receipt ✅
          </button>
        </div>
      </div>
    </div>
  );
};
