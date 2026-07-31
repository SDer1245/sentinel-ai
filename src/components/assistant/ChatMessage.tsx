'use client';

import React, { useState } from 'react';
import { ChatMessageItem } from '@/types/assistant';
import { Shield, User, Copy, Check, RefreshCw, Sparkles, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatMessageProps {
  message: ChatMessageItem;
  onRegenerate?: () => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, onRegenerate }) => {
  const [copied, setCopied] = useState(false);
  const isUser = message.sender === 'user';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn('flex gap-3 sm:gap-4 my-4', isUser ? 'flex-row-reverse' : 'flex-row')}>
      
      {/* Sender Avatar Icon */}
      <div
        className={cn(
          'w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-xs font-mono font-bold border shadow-lg',
          isUser
            ? 'bg-slate-800 border-slate-700 text-slate-200'
            : 'bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border-cyan-500/40 text-cyan-400'
        )}
      >
        {isUser ? <User className="w-4 h-4" /> : <Shield className="w-4 h-4 text-cyan-400" />}
      </div>

      {/* Message Content Bubble */}
      <div className={cn('max-w-2xl space-y-2', isUser ? 'text-right' : 'text-left')}>
        
        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
          <span className="font-bold text-slate-300">{isUser ? 'You' : 'SentinelAI Safety Engine'}</span>
          <span>• {message.timestamp}</span>
        </div>

        <div
          className={cn(
            'p-4 rounded-2xl border text-sm leading-relaxed whitespace-pre-wrap font-sans shadow-xl',
            isUser
              ? 'bg-cyan-950/40 border-cyan-500/30 text-cyan-100 rounded-tr-none'
              : 'bg-slate-900/90 border-slate-800 text-slate-100 rounded-tl-none'
          )}
        >
          {message.content}
        </div>

        {/* Simple Explanation Callout */}
        {!isUser && message.simpleExplanation && (
          <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-200 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-cyan-300">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Simple Language Summary:</span>
            </div>
            <p className="font-sans text-slate-200 leading-normal">{message.simpleExplanation}</p>
          </div>
        )}

        {/* Action Toolbar for Assistant Response */}
        {!isUser && (
          <div className="flex items-center gap-2 pt-1 text-xs">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>

            {onRegenerate && (
              <button
                onClick={onRegenerate}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                <span>Regenerate</span>
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
