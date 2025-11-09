
import React, { useState, useCallback } from 'react';
import type { Language } from '../types';
import { UI_STRINGS } from '../constants';
import { translateText } from '../services/geminiService';

interface TranslatorProps {
  language: Language;
  onClose: () => void;
}

const Translator: React.FC<TranslatorProps> = ({ language, onClose }) => {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLanguage, setTargetLanguage] = useState<Language>(language === 'pt' ? 'en' : 'pt');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTranslate = useCallback(async () => {
    if (!sourceText.trim()) return;
    setIsLoading(true);
    setError(null);
    setTranslatedText('');
    try {
      const result = await translateText(sourceText, targetLanguage);
      setTranslatedText(result);
    } catch (e) {
      setError(UI_STRINGS.errorOccurred[language]);
    } finally {
      setIsLoading(false);
    }
  }, [sourceText, targetLanguage, language]);
  
  const toggleTargetLanguage = () => {
    setTargetLanguage(prev => prev === 'pt' ? 'en' : 'pt');
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-20 animate-fade-in">
      <div className="bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl m-4 border border-slate-700 animate-slide-in-up">
        <header className="p-4 flex justify-between items-center border-b border-slate-700">
          <h2 className="text-lg font-bold text-white">{UI_STRINGS.translatorTitle[language]}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>
        <main className="p-6 space-y-4">
          <textarea
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder={UI_STRINGS.sourceTextPlaceholder[language]}
            className="w-full h-32 p-3 bg-slate-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            disabled={isLoading}
          />
          <div className="flex justify-center items-center">
             <button onClick={toggleTargetLanguage} className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition-transform duration-300 text-white flex items-center gap-2">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M10 3a.75.75 0 01.75.75v10.5a.75.75 0 01-1.5 0V3.75A.75.75 0 0110 3zM3.75 10a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.5a.75.75 0 01-.75-.75z" clipRule="evenodd" transform="rotate(90 10 10)" />
               </svg>
               <span className="text-sm font-medium">{targetLanguage === 'pt' ? 'PT' : 'EN'}</span>
             </button>
          </div>
          <div className="w-full h-32 p-3 bg-slate-900 text-slate-300 rounded-md overflow-y-auto relative">
            {isLoading ? (
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:0s]"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:0.2s] ml-2"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:0.4s] ml-2"></div>
                </div>
            ) : (
                <p className="whitespace-pre-wrap">{translatedText || (error || '')}</p>
            )}
            </div>
        </main>
        <footer className="p-4 flex justify-end border-t border-slate-700">
          <button
            onClick={handleTranslate}
            disabled={isLoading || !sourceText.trim()}
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition disabled:bg-slate-600 disabled:cursor-not-allowed"
          >
            {UI_STRINGS.translateAction[language]}
          </button>
        </footer>
      </div>
    </div>
  );
};

export default Translator;
