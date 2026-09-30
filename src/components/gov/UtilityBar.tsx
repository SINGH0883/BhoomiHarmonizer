import React from 'react';
import { TextSizeControl, ContrastToggle } from './TextSizeControl';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export const UtilityBar: React.FC = () => {
  const { i18n } = useTranslation();

  const handleLanguageToggle = (lang: 'en' | 'hi') => {
    i18n.changeLanguage(lang);
    localStorage.setItem('bhoomi_lang', lang);
  };

  return (
    <div className="bg-[var(--navy-deep)] text-white text-xs h-9 flex items-center px-4 sm:px-6 select-none border-b border-white/10">
      {/* Skip to Main Content Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
        {/* Left Links */}
        <div className="flex items-center gap-3 sm:gap-4 text-[11px] text-white/80">
          <a
            href="#main-content"
            className="hover:text-white hover:underline focus:text-white"
          >
            Skip to Main Content
          </a>
          <span className="text-white/30">|</span>
          <a
            href="/help#screen-reader"
            className="hidden sm:inline hover:text-white hover:underline"
          >
            Screen Reader Access
          </a>
        </div>

        {/* Right Accessibility & Language Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <TextSizeControl />
          <ContrastToggle />

          <span className="text-white/30 hidden sm:inline">|</span>

          {/* Bilingual Language Switch */}
          <div className="flex items-center gap-1 font-semibold text-xs">
            <button
              onClick={() => handleLanguageToggle('en')}
              className={`px-1.5 py-0.5 rounded transition-colors ${
                i18n.language === 'en' ? 'bg-white text-[#0A2247]' : 'text-white/80 hover:text-white'
              }`}
            >
              English
            </button>
            <span className="text-white/40">/</span>
            <button
              onClick={() => handleLanguageToggle('hi')}
              className={`px-1.5 py-0.5 rounded transition-colors ${
                i18n.language === 'hi' ? 'bg-white text-[#0A2247]' : 'text-white/80 hover:text-white'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
