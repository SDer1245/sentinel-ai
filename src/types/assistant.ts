export type SupportedLanguage = 'en' | 'hi' | 'gu';

export interface ChatMessageItem {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  language: SupportedLanguage;
  timestamp: string;
  scamCategory?: string;
  simpleExplanation?: string;
  isStreaming?: boolean;
}

export interface ConversationThread {
  id: string;
  title: string;
  lastUpdated: string;
  language: SupportedLanguage;
  messages: ChatMessageItem[];
}
