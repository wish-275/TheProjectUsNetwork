import React, { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Globe,
  Lock,
  Moon,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Type,
  Wifi,
} from 'lucide-react';
import { LANGUAGE_LABELS, TranslationPack } from '../data/translations';
import { AppRoute, Language, VibeSettings } from '../types';

interface CrisisFooterProps {
  t: TranslationPack;
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  vibe: VibeSettings;
  onUpdateVibe: (next: VibeSettings) => void;
}

export const CrisisFooter: React.FC<CrisisFooterProps> = ({
  t,
  route,
  onNavigate,
  lang,
  onChangeLang,
  vibe,
  onUpdateVibe,
}) => {
  const [vibeOpen, setVibeOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const vibeRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (vibeRef.current && !vibeRef.current.contains(e.target as Node)) {
        setVibeOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <footer className="mt-14 border-t-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#F2ECF9] dark:bg-[#1A1624]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 space-y-5">
        {/* Crisis Helplines */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-[#231B2E] dark:text-[#F2ECF9]">
              <ShieldAlert className="w-4 h-4 text-[#6D1D8E] dark:text-[#B8A9E6] shrink-0" />
              <span>{t.crisisLead}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://findahelpline.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>Find A Helpline</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://kidshelpline.com.au"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs font-semibold text-[#231B2E] dark:text-[#F2ECF9] hover:border-[#9B7EDB] transition-colors whitespace-nowrap"
            >
              <span>Kids Helpline</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://lifeline.org.au"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs font-semibold text-[#231B2E] dark:text-[#F2ECF9] hover:border-[#9B7EDB] transition-colors whitespace-nowrap"
            >
              <span>Lifeline</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Utility Bar: Doodle Wall + Language + Vibe & Access + Team Login */}
        <div className="pt-4 border-t border-[#E3DAF0] dark:border-[#352D48] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Doodle Wall button */}
            <button
              type="button"
              onClick={() => onNavigate({ page: 'wall' })}
              className={`h-9 px-3 rounded-xl border-[1.5px] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                route.page === 'wall'
                  ? 'border-[#6D1D8E] bg-[#EFE9FA] dark:bg-[#2D2440] text-[#6D1D8E] dark:text-[#F2ECF9] font-semibold'
                  : 'border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-[#231B2E] dark:text-[#F2ECF9] hover:border-[#9B7EDB]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#7C4DBA] dark:text-[#B8A9E6] shrink-0" />
              <span>{t.navWall}</span>
            </button>

            {/* Language Switcher (opens upward) */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => {
                  setLangOpen((v) => !v);
                  setVibeOpen(false);
                }}
                aria-label="Language switcher"
                className="h-9 px-3 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs sm:text-sm font-medium text-[#231B2E] dark:text-[#F2ECF9] flex items-center gap-1.5 hover:border-[#9B7EDB] transition-colors whitespace-nowrap shrink-0"
              >
                <Globe className="w-3.5 h-3.5 text-[#7C4DBA] dark:text-[#B8A9E6] shrink-0" />
                <span>{LANGUAGE_LABELS[lang]}</span>
              </button>

              {langOpen && (
                <div className="absolute start-0 bottom-full mb-2 w-44 z-50 zine-card p-1.5 shadow-lg">
                  {(Object.keys(LANGUAGE_LABELS) as Language[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        onChangeLang(code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-start px-3 py-2 rounded-xl text-sm transition-colors flex items-center justify-between ${
                        lang === code
                          ? 'bg-[#EFE9FA] dark:bg-[#2D2440] text-[#6D1D8E] dark:text-[#F2ECF9] font-semibold'
                          : 'text-[#5F5570] dark:text-[#B6ABC9] hover:bg-[#F2ECF9] dark:hover:bg-[#272136]'
                      }`}
                    >
                      <span>{LANGUAGE_LABELS[code]}</span>
                      {code === 'ar' && <span className="text-[11px] opacity-70">RTL</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Vibe & Accessibility Popover (opens upward) */}
            <div className="relative" ref={vibeRef}>
              <button
                type="button"
                onClick={() => {
                  setVibeOpen((v) => !v);
                  setLangOpen(false);
                }}
                aria-label={t.vibeButton}
                className="h-9 px-3 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs sm:text-sm font-medium text-[#231B2E] dark:text-[#F2ECF9] flex items-center gap-1.5 hover:border-[#9B7EDB] transition-colors whitespace-nowrap shrink-0"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#7C4DBA] dark:text-[#B8A9E6] shrink-0" />
                <span>{t.vibeButton}</span>
              </button>

              {vibeOpen && (
                <div className="absolute end-0 sm:end-auto sm:start-0 bottom-full mb-2 w-72 z-50 zine-card p-4 shadow-xl space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#231B2E] dark:text-[#F2ECF9]">
                      {t.vibeTitle}
                    </span>
                    <span className="text-xs font-medium text-[#7C4DBA] dark:text-[#B8A9E6]">
                      comfy mode
                    </span>
                  </div>

                  {/* Theme toggle */}
                  <div className="space-y-1.5">
                    <span className="text-xs text-[#5F5570] dark:text-[#B6ABC9] block">
                      {t.themeLabel}
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F2ECF9] dark:bg-[#272136]">
                      <button
                        type="button"
                        onClick={() => onUpdateVibe({ ...vibe, theme: 'light' })}
                        className={`py-1.5 px-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                          vibe.theme === 'light'
                            ? 'bg-white text-[#231B2E] shadow-sm'
                            : 'text-[#5F5570] dark:text-[#B6ABC9]'
                        }`}
                      >
                        <Sun className="w-3.5 h-3.5" />
                        <span className="truncate">{t.themeDay}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateVibe({ ...vibe, theme: 'dark' })}
                        className={`py-1.5 px-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                          vibe.theme === 'dark'
                            ? 'bg-[#1E1A29] text-[#F2ECF9] shadow-sm'
                            : 'text-[#5F5570] dark:text-[#B6ABC9]'
                        }`}
                      >
                        <Moon className="w-3.5 h-3.5" />
                        <span className="truncate">{t.themeNight}</span>
                      </button>
                    </div>
                  </div>

                  {/* Dyslexia-Friendly Font */}
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateVibe({ ...vibe, dyslexiaFont: !vibe.dyslexiaFont })
                    }
                    className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] hover:border-[#9B7EDB] text-start transition-colors"
                  >
                    <div className="flex items-start gap-2.5">
                      <Type className="w-4 h-4 mt-0.5 text-[#6D1D8E] dark:text-[#B8A9E6] shrink-0" />
                      <div>
                        <div className="text-xs font-semibold text-[#231B2E] dark:text-[#F2ECF9]">
                          {t.dyslexiaLabel}
                        </div>
                        <div className="text-[11px] text-[#5F5570] dark:text-[#B6ABC9]">
                          {t.dyslexiaDesc}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                        vibe.dyslexiaFont
                          ? 'bg-[#6D1D8E] dark:bg-[#9B7EDB] justify-end'
                          : 'bg-[#E3DAF0] dark:bg-[#352D48] justify-start'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white shadow-sm" />
                    </span>
                  </button>

                  {/* Data Saver */}
                  <button
                    type="button"
                    onClick={() => onUpdateVibe({ ...vibe, dataSaver: !vibe.dataSaver })}
                    className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] hover:border-[#9B7EDB] text-start transition-colors"
                  >
                    <div className="flex items-start gap-2.5">
                      <Wifi className="w-4 h-4 mt-0.5 text-[#7C4DBA] dark:text-[#B8A9E6] shrink-0" />
                      <div>
                        <div className="text-xs font-semibold text-[#231B2E] dark:text-[#F2ECF9]">
                          {t.dataSaverLabel}
                        </div>
                        <div className="text-[11px] text-[#5F5570] dark:text-[#B6ABC9]">
                          {t.dataSaverDesc}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                        vibe.dataSaver
                          ? 'bg-[#7C4DBA] dark:bg-[#B8A9E6] justify-end'
                          : 'bg-[#E3DAF0] dark:bg-[#352D48] justify-start'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white shadow-sm" />
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'team' })}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#6D1D8E] dark:hover:text-[#F2ECF9] underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <Lock className="w-3 h-3" />
            <span>{t.teamLoginLink}</span>
          </button>
        </div>

        {/* Shared Device Reminder */}
        <p className="text-xs text-[#5F5570] dark:text-[#B6ABC9] leading-relaxed max-w-3xl">
          {t.crisisReminder}
        </p>
      </div>
    </footer>
  );
};
