'use client';

import React from 'react';
import { SupportedLanguage } from '@/types/assistant';
import { Sparkles, ArrowUpRight } from 'lucide-react';

interface SuggestedPromptsProps {
  language: SupportedLanguage;
  onSelectPrompt: (prompt: string) => void;
}

export const SuggestedPrompts: React.FC<SuggestedPromptsProps> = ({ language, onSelectPrompt }) => {
  const promptsMap: Record<SupportedLanguage, string[]> = {
    en: [
      'Explain Digital Arrest scam in simple terms',
      'Do I need my UPI PIN to receive money?',
      'How does 1930 Cyber Helpline Golden Hour work?',
      'How to identify malicious SBI-KYC.apk file?',
    ],
    hi: [
      'डिजिटल अरेस्ट (Digital Arrest) घोटाला क्या है?',
      'क्या पैसे लेने के लिए यूपीआई पिन की जरूरत होती है?',
      'साइबर हेल्पलाइन 1930 का उपयोग कैसे करें?',
      'फर्जी बैंक लिंक और एपीके फाइल कैसे पहचानें?',
    ],
    gu: [
      'ડિજિટલ અરેસ્ટ (Digital Arrest) સ્કેમ શું છે?',
      'શું પૈસા મેળવવા માટે યુપીઆઈ પિન ની જરૂર પડે?',
      'સાયબર હેલ્પલાઇન 1930 નો ઉપયોગ કેવી રીતે કરવો?',
      'નકલી APK અને બેંક લિંક કેવી રીતે ઓળખવી?',
    ],
  };

  const currentPrompts = promptsMap[language] || promptsMap.en;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        <span>Suggested Prompts:</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {currentPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => onSelectPrompt(p)}
            className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 text-left text-xs font-sans text-slate-300 hover:text-white transition-all flex items-center justify-between group cursor-pointer"
          >
            <span className="truncate pr-2">{p}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};
