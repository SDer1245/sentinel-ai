'use client';

import React, { useState } from 'react';
import { SupportedLanguage, ChatMessageItem, ConversationThread } from '@/types/assistant';
import { generateAssistantResponse } from '@/lib/assistantEngine';
import { ChatSidebar } from '@/components/assistant/ChatSidebar';
import { ChatMessage } from '@/components/assistant/ChatMessage';
import { LanguageSelector } from '@/components/assistant/LanguageSelector';
import { SuggestedPrompts } from '@/components/assistant/SuggestedPrompts';
import { VoiceInputModal } from '@/components/assistant/VoiceInputModal';
import { CyberBackground } from '@/components/background/CyberBackground';
import { Button } from '@/components/ui/Button';
import { Send, Mic, Shield, Sparkles, RefreshCw, ArrowLeft } from 'lucide-react';

export default function AssistantPage() {
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);

  const initialMessage: ChatMessageItem = {
    id: 'msg-1',
    sender: 'assistant',
    content: `Hello! I am **SentinelAI Assistant**. Ask me any question about financial scams, UPI safety, Digital Arrest video calls, or malicious app links. Select your preferred language below:`,
    language: 'en',
    timestamp: 'Just now',
    simpleExplanation: 'Ask me anything about scams in simple English, Hindi, or Gujarati.',
  };

  const [threads, setThreads] = useState<ConversationThread[]>([
    {
      id: 'thread-1',
      title: 'Digital Arrest & Skype Scam Inquiry',
      lastUpdated: 'Just now',
      language: 'en',
      messages: [initialMessage],
    },
    {
      id: 'thread-2',
      title: 'UPI Collect & Soundbox Verification',
      lastUpdated: 'Yesterday',
      language: 'hi',
      messages: [],
    },
  ]);

  const [activeThreadId, setActiveThreadId] = useState('thread-1');
  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0];

  const handleSendMessage = (textToSend?: string) => {
    const messageContent = textToSend || input;
    if (!messageContent.trim()) return;

    const userMsg: ChatMessageItem = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content: messageContent,
      language,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Append user message
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThreadId ? { ...t, messages: [...t.messages, userMsg] } : t
      )
    );

    if (!textToSend) setInput('');
    setIsTyping(true);

    // Simulate AI streaming response
    setTimeout(() => {
      const response = generateAssistantResponse(messageContent, language);

      const aiMsg: ChatMessageItem = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        content: response.text,
        language,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        simpleExplanation: response.simpleExplanation,
      };

      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThreadId ? { ...t, messages: [...t.messages, aiMsg] } : t
        )
      );
      setIsTyping(false);
    }, 900);
  };

  const handleNewChat = () => {
    const newThread: ConversationThread = {
      id: `thread-${Date.now()}`,
      title: `Safety Inquiry #${threads.length + 1}`,
      lastUpdated: 'Just now',
      language,
      messages: [
        {
          id: `msg-init-${Date.now()}`,
          sender: 'assistant',
          content: 'Hello! I am ready to help you analyze any financial scam or safety inquiry.',
          language,
          timestamp: 'Just now',
        },
      ],
    };
    setThreads([newThread, ...threads]);
    setActiveThreadId(newThread.id);
  };

  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-hidden">
      <CyberBackground />

      {/* Top Header */}
      <header className="relative z-20 w-full backdrop-blur-xl bg-slate-950/90 border-b border-slate-800 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href="/" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </a>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-cyan-400" />
            <h1 className="text-base font-bold text-white font-mono tracking-tight">Sentinel<span className="text-cyan-400">AI Safety Assistant</span></h1>
          </div>
        </div>

        {/* Multilingual Selector */}
        <LanguageSelector currentLang={language} onSelectLang={setLanguage} />
      </header>

      {/* Main Workspace Layout */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto overflow-hidden">
        
        {/* Left Sidebar Drawer */}
        <ChatSidebar
          threads={threads}
          activeThreadId={activeThreadId}
          onSelectThread={setActiveThreadId}
          onNewChat={handleNewChat}
        />

        {/* Center Chat Viewport */}
        <div className="flex-1 flex flex-col justify-between p-4 sm:p-6 space-y-4 max-h-[calc(100vh-80px)] overflow-y-auto">
          
          {/* Message List */}
          <div className="flex-1 space-y-4 overflow-y-auto pr-1">
            {activeThread.messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                message={msg}
                onRegenerate={msg.sender === 'assistant' ? () => handleSendMessage(activeThread.messages[activeThread.messages.length - 2]?.content) : undefined}
              />
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs font-mono text-cyan-400 w-fit">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Neural Safety Model Reasoning...</span>
              </div>
            )}
          </div>

          {/* Bottom Controls & Suggested Prompts */}
          <div className="space-y-4 pt-2 border-t border-slate-800/80 bg-slate-950/80 p-3 rounded-2xl backdrop-blur-xl">
            
            {/* Suggested Prompts Grid */}
            {activeThread.messages.length <= 2 && (
              <SuggestedPrompts language={language} onSelectPrompt={(p) => handleSendMessage(p)} />
            )}

            {/* Message Input Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <button
                type="button"
                onClick={() => setVoiceModalOpen(true)}
                className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors cursor-pointer"
                title="Voice Input"
              >
                <Mic className="w-5 h-5" />
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'स्कैम या सुरक्षा से जुड़ा कोई भी सवाल पूछें...'
                    : language === 'gu'
                    ? 'સ્કેમ અથવા સુરક્ષા અંગે કોઈપણ પ્રશ્ન પૂછો...'
                    : 'Ask any financial scam or safety question...'
                }
                className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm font-sans"
              />

              <Button
                type="submit"
                variant="cyber"
                size="md"
                disabled={!input.trim()}
                icon={<Send className="w-4 h-4" />}
              >
                Send
              </Button>
            </form>

          </div>

        </div>

      </div>

      {/* Voice Input Modal */}
      <VoiceInputModal
        isOpen={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        language={language}
        onVoiceTranscript={(t) => handleSendMessage(t)}
      />

    </main>
  );
}
