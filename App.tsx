
import React, { useState, useEffect, useCallback } from 'react';
import type { AppState, Language, Message } from './types';
import { UI_STRINGS } from './constants';
import { createChat } from './services/geminiService';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';
import Translator from './components/Translator';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    language: 'pt',
    messages: [],
    isLoading: false,
    chat: null,
    showTranslator: false,
    error: null,
  });

  const initializeChat = useCallback((lang: Language) => {
    if (!process.env.API_KEY) {
      setState(s => ({ ...s, error: UI_STRINGS.apiKeyMissing[lang] }));
      return;
    }

    const disclaimer = {
      id: 'disclaimer-0',
      sender: 'system' as const,
      text: UI_STRINGS.disclaimer[lang],
    };
    
    const initialMessage = {
      id: 'initial-0',
      sender: 'bot' as const,
      text: lang === 'pt'
        ? 'Olá! Como posso ajudar você hoje?'
        : 'Hello! How can I assist you today?',
    };

    try {
      const newChat = createChat(lang);
      setState(s => ({
        ...s,
        chat: newChat,
        messages: [disclaimer, initialMessage],
        error: null,
      }));
    } catch (e) {
      setState(s => ({...s, error: UI_STRINGS.errorOccurred[lang]}));
    }
  }, []);

  useEffect(() => {
    initializeChat(state.language);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.language]);

  const handleLanguageChange = (lang: Language) => {
    setState(s => ({ ...s, language: lang, isLoading: false }));
  };

  const handleSendMessage = async (text: string) => {
    if (!state.chat) return;

    const userMessage: Message = { id: Date.now().toString(), sender: 'user', text };
    setState(s => ({ ...s, messages: [...s.messages, userMessage], isLoading: true, error: null }));
    
    try {
      const response = await state.chat.sendMessage({ message: text });
      const botMessage: Message = { id: Date.now().toString() + '-bot', sender: 'bot', text: response.text };
      setState(s => ({ ...s, messages: [...s.messages, botMessage], isLoading: false }));
    } catch (e) {
      const errorMsg = UI_STRINGS.errorOccurred[state.language];
      const errorMessage: Message = { id: Date.now().toString() + '-err', sender: 'system', text: errorMsg };
      setState(s => ({...s, messages: [...s.messages, errorMessage], isLoading: false, error: errorMsg}));
      console.error(e);
    }
  };

  const toggleView = () => {
    setState(s => ({ ...s, showTranslator: !s.showTranslator }));
  };
  
  return (
    <div className="h-screen w-screen bg-slate-900 text-white flex flex-col font-sans">
      <style>{`
        @keyframes fade-in { 0% { opacity: 0; } 100% { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.3s ease-in-out; }
        @keyframes fade-in-up { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fade-in-up 0.5s ease-out; }
        @keyframes slide-in-up { 0% { transform: translateY(50px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        .animate-slide-in-up { animation: slide-in-up 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
      `}</style>
      
      <Header 
        language={state.language} 
        onLanguageChange={handleLanguageChange}
        onToggleView={toggleView}
        isChatView={!state.showTranslator}
      />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <ChatWindow messages={state.messages} isLoading={state.isLoading} />
        <MessageInput onSendMessage={handleSendMessage} isLoading={state.isLoading} language={state.language} />
      </main>
      
      {state.showTranslator && <Translator language={state.language} onClose={toggleView} />}
    </div>
  );
};

export default App;
