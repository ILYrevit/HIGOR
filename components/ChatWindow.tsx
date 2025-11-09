
import React, { useRef, useEffect } from 'react';
import type { Message } from '../types';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatBubble: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.sender === 'user';
  const isBot = message.sender === 'bot';
  const isSystem = message.sender === 'system';
  
  const bubbleClasses = React.useMemo(() => {
    if (isUser) return 'bg-blue-600 text-white self-end';
    if (isBot) return 'bg-slate-700 text-slate-200 self-start';
    if (isSystem) return 'bg-yellow-500/20 text-yellow-300 self-center text-sm text-center italic';
    return '';
  }, [isUser, isBot, isSystem]);

  return (
    <div className={`max-w-xs md:max-w-md lg:max-w-2xl px-4 py-3 rounded-2xl ${bubbleClasses} animate-fade-in-up`}>
      <p className="whitespace-pre-wrap">{message.text}</p>
    </div>
  );
};

const LoadingIndicator: React.FC = () => (
  <div className="self-start flex items-center gap-2">
      <div className="bg-slate-700 rounded-2xl px-4 py-3 flex items-center gap-2">
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:0.2s]"></div>
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:0.4s]"></div>
      </div>
  </div>
);

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto">
      <div className="flex flex-col gap-4">
        {messages.map((msg) => (
          <ChatBubble key={msg.id} message={msg} />
        ))}
        {isLoading && <LoadingIndicator />}
      </div>
    </div>
  );
};

export default ChatWindow;
