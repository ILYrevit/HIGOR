
import React, { useState } from 'react';
import type { Language } from '../types';
import { UI_STRINGS } from '../constants';

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  language: Language;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, isLoading, language }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <div className="p-4 bg-slate-800/50 backdrop-blur-sm border-t border-slate-700">
      <form onSubmit={handleSubmit} className="container mx-auto flex items-center gap-4">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={UI_STRINGS.chatPlaceholder[language]}
          className="flex-1 bg-slate-700 text-white placeholder-slate-400 rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white rounded-full p-3 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition disabled:bg-slate-600 disabled:cursor-not-allowed"
          disabled={isLoading || !message.trim()}
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
