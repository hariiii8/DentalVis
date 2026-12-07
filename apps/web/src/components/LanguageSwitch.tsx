// apps/web/src/components/LanguageSwitch.tsx
// Premium Apple-inspired Liquid Glass two-position sliding English / Tamil language switch.

'use client';

import React from 'react';
import { useLanguage, type Language } from '@/context/LanguageContext';

interface LanguageSwitchProps {
  size?: 'sm' | 'md';
  className?: string;
}

export function LanguageSwitch({ size = 'md', className = '' }: LanguageSwitchProps) {
  const { language, setLanguage } = useLanguage();
  const isTamil = language === 'ta';

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setLanguage('en');
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setLanguage('ta');
    }
  };

  const selectLanguage = (next: Language) => {
    if (next !== language) {
      setLanguage(next);
    }
  };

  const dimensions =
    size === 'sm'
      ? {
          container: 'p-1 w-[114px] h-9',
          option: 'text-xs',
        }
      : {
          container: 'p-1 w-[136px] h-10',
          option: 'text-xs sm:text-[13px]',
        };

  return (
    <div
      role="radiogroup"
      aria-label={isTamil ? 'மொழி தேர்வு' : 'Language selector'}
      onKeyDown={handleKeyDown}
      data-testid="language-switch"
      data-active-language={language}
      className={`relative inline-grid grid-cols-2 items-center rounded-full liquid-glass-lens bg-white/65 border border-white/90 shadow-[0_6px_18px_-6px_rgba(22,75,80,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] select-none shrink-0 isolate ${dimensions.container} ${className}`}
    >
      {/* Subtle outer Liquid Glass rim */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#20B2AA]/20"
      />

      {/* Smooth physically sliding active indicator */}
      <span
        aria-hidden="true"
        data-testid="language-switch-thumb"
        className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-[#20B2AA] to-[#164B50] shadow-[0_4px_14px_-2px_rgba(32,178,170,0.55),inset_0_1px_0_rgba(255,255,255,0.45)] transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1.12,0.36,1)] motion-reduce:transition-none will-change-transform ${
          isTamil ? 'translate-x-full' : 'translate-x-0'
        }`}
      />

      <button
        type="button"
        role="radio"
        aria-checked={!isTamil}
        aria-label="English"
        onClick={() => selectLanguage('en')}
        className={`relative z-10 h-full w-full flex items-center justify-center rounded-full font-extrabold tracking-wide transition-colors duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] ${dimensions.option} ${
          !isTamil
            ? 'text-white'
            : 'text-[#164B50]/85 hover:text-[#164B50]'
        }`}
      >
        EN
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={isTamil}
        aria-label="தமிழ்"
        onClick={() => selectLanguage('ta')}
        className={`relative z-10 h-full w-full flex items-center justify-center rounded-full font-tamil font-bold tracking-normal transition-colors duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] ${dimensions.option} ${
          isTamil
            ? 'text-white'
            : 'text-[#164B50]/85 hover:text-[#164B50]'
        }`}
      >
        தமிழ்
      </button>
    </div>
  );
}
