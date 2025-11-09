
import React from 'react';
import type { Language } from '../types';
import { UI_STRINGS } from '../constants';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onToggleView: () => void;
  isChatView: boolean;
}

const LanguageSwitcher: React.FC<{ language: Language, onLanguageChange: (lang: Language) => void }> = ({ language, onLanguageChange }) => (
  <div className="flex items-center bg-slate-700 rounded-full p-1">
    <button
      onClick={() => onLanguageChange('pt')}
      className={`px-3 py-1 text-sm rounded-full transition-colors duration-300 ${language === 'pt' ? 'bg-blue-500 text-white' : 'text-slate-300 hover:bg-slate-600'}`}
    >
      PT
    </button>
    <button
      onClick={() => onLanguageChange('en')}
      className={`px-3 py-1 text-sm rounded-full transition-colors duration-300 ${language === 'en' ? 'bg-blue-500 text-white' : 'text-slate-300 hover:bg-slate-600'}`}
    >
      EN
    </button>
  </div>
);

const ViewToggleButton: React.FC<{ language: Language, onToggleView: () => void, isChatView: boolean }> = ({ language, onToggleView, isChatView }) => (
    <button
      onClick={onToggleView}
      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-700 rounded-full hover:bg-slate-600 transition-colors duration-300"
    >
      {isChatView ? UI_STRINGS.translate[language] : UI_STRINGS.chat[language]}
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" transform="rotate(45 10 10)" />
      </svg>
    </button>
);


const Header: React.FC<HeaderProps> = ({ language, onLanguageChange, onToggleView, isChatView }) => {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm p-4 border-b border-slate-700 sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-white">
          {UI_STRINGS.appTitle[language]}
        </h1>
        <div className="flex items-center gap-4">
          <ViewToggleButton language={language} onToggleView={onToggleView} isChatView={isChatView} />
          <LanguageSwitcher language={language} onLanguageChange={onLanguageChange} />
        </div>
      </div>
    </header>
  );
};

export default Header;
