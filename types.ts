
import type { Chat } from '@google/genai';

export type Language = 'pt' | 'en';

export type Sender = 'user' | 'bot' | 'system';

export interface Message {
  id: string;
  sender: Sender;
  text: string;
}

export interface UIStrings {
  [key: string]: {
    [lang in Language]: string;
  };
}

export interface AppState {
    language: Language;
    messages: Message[];
    isLoading: boolean;
    chat: Chat | null;
    showTranslator: boolean;
    error: string | null;
}
