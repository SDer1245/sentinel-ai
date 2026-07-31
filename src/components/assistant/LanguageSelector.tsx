'use client';

import React from 'react';
import { SupportedLanguage } from '@/types/assistant';
import { Globe } from 'lucide-react';

interface LanguageSelectorProps {
  currentLang: SupportedLanguage;
  onSelectLang: (lang: SupportedLanguage) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ currentLang, onSelectLang }) => {
  const languages: { id: SupportedLanguage; label: string; native: string }[] = [
    { id: 'en', label: 'English', native: 'English' },
    { id: 'hi', label: 'Hindi', native: 'हिन्दी' },
    { id: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  ];

  return (
    <div className="flex items-center gap-2 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800">
      <Globe className="w-4 h-4 text-cyan-400 ml-1 shrink-0" />
      <div className="flex items-center gap-1">
        {languages.map((l) => (
          <button
            key={l.id}
            onClick={() => onSelectLang(l.id)}
            className={`px-3 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              currentLang === l.id
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/40 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            {l.native}
          </button>
        ))}
      </div>
    </div>
  );
};
