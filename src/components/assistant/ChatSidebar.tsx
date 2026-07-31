'use client';

import React from 'react';
import { ConversationThread } from '@/types/assistant';
import { Plus, MessageSquare, Shield, Trash2, PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ChatSidebarProps {
  threads: ConversationThread[];
  activeThreadId: string;
  onSelectThread: (id: string) => void;
  onNewChat: () => void;
}

export const ChatSidebar: React.FC<ChatSidebarProps> = ({
  threads,
  activeThreadId,
  onSelectThread,
  onNewChat,
}) => {
  return (
    <aside className="w-full lg:w-72 bg-slate-950 border-r border-slate-800/80 p-4 flex flex-col justify-between h-full space-y-4">
      
      <div className="space-y-4">
        {/* New Chat Button */}
        <Button
          variant="cyber"
          size="md"
          className="w-full justify-start"
          onClick={onNewChat}
          icon={<Plus className="w-4 h-4" />}
        >
          New Safety Consultation
        </Button>

        {/* Conversation Threads History */}
        <div className="space-y-2">
          <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider px-1">
            Recent Consultations
          </span>

          <div className="space-y-1 max-h-[340px] overflow-y-auto pr-1">
            {threads.map((t) => (
              <button
                key={t.id}
                onClick={() => onSelectThread(t.id)}
                className={`w-full text-left p-3 rounded-xl text-xs font-mono transition-all flex items-center gap-2.5 cursor-pointer ${
                  activeThreadId === t.id
                    ? 'bg-slate-800 text-cyan-300 font-bold border border-slate-700 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                }`}
              >
                <MessageSquare className="w-4 h-4 shrink-0 text-cyan-400" />
                <span className="truncate flex-1">{t.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency Helpline Banner */}
      <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/30 text-xs font-mono space-y-2">
        <div className="flex items-center gap-1.5 text-rose-300 font-bold">
          <PhoneCall className="w-4 h-4 text-rose-400" />
          <span>Need Immediate Help?</span>
        </div>
        <p className="text-slate-400 text-[11px]">Dial 1930 Cyber Crime Helpline within the Golden Hour.</p>
        <a href="tel:1930" className="block">
          <Button variant="danger" size="sm" className="w-full">
            Call 1930
          </Button>
        </a>
      </div>

    </aside>
  );
};
