'use client';

import React, { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Mic, MicOff, Volume2, Sparkles } from 'lucide-react';
import { SupportedLanguage } from '@/types/assistant';

interface VoiceInputModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: SupportedLanguage;
  onVoiceTranscript: (transcript: string) => void;
}

export const VoiceInputModal: React.FC<VoiceInputModalProps> = ({
  isOpen,
  onClose,
  language,
  onVoiceTranscript,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  const sampleTranscripts: Record<SupportedLanguage, string> = {
    en: 'Someone called me on Skype saying they are CBI officer DCP Vikram and demanded money for digital arrest.',
    hi: 'मुझे स्काइप पर एक वीडियो कॉल आया, जिसमें उन्होंने खुद को सीबीआई अधिकारी बताकर डिजिटल अरेस्ट की धमकी दी।',
    gu: 'મને સ્કાયપે પર વીડિયો કૉલ આવ્યો જેમાં તેમણે સીબીઆઈ અધિકારી હોવાનો દાવો કરી ડિજિટલ અરેસ્ટ ની ધમકી આપી.',
  };

  useEffect(() => {
    if (isOpen) {
      setIsListening(true);
      const timer = setTimeout(() => {
        setTranscript(sampleTranscripts[language]);
        setIsListening(false);
      }, 2500);
      return () => clearTimeout(timer);
    } else {
      setTranscript('');
    }
  }, [isOpen, language]);

  const handleSend = () => {
    if (transcript) {
      onVoiceTranscript(transcript);
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="AI Voice Input Assistant">
      <div className="space-y-6 text-center py-4">
        
        {/* Pulsing Mic Visual */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          {isListening && (
            <div className="absolute inset-0 rounded-full bg-cyan-500/20 animate-ping border border-cyan-400/40" />
          )}
          <div className="w-20 h-20 rounded-full bg-slate-950 border-2 border-cyan-500 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.3)]">
            <Mic className={`w-8 h-8 ${isListening ? 'text-cyan-400 animate-pulse' : 'text-slate-400'}`} />
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white font-mono">
            {isListening ? 'Listening to Voice Audio...' : 'Voice Capture Complete'}
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            Language: <strong className="text-cyan-400 uppercase font-mono">{language}</strong>
          </p>
        </div>

        {/* Recognized Transcript Display */}
        {transcript && (
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-left text-xs font-mono text-cyan-200">
            <span className="text-slate-500 font-bold block mb-1">Captured Transcript:</span>
            "{transcript}"
          </div>
        )}

        <div className="flex gap-3 justify-center pt-2">
          <Button variant="outline" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="cyber" size="md" onClick={handleSend} disabled={!transcript}>
            Send Voice Inquiry
          </Button>
        </div>

      </div>
    </Modal>
  );
};
