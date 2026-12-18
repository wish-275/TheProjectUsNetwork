import React, { useEffect, useRef, useState } from 'react';
import { Globe, LogOut, Moon, SlidersHorizontal, Sun, Type, Wifi } from 'lucide-react';
import { LANGUAGE_LABELS, TranslationPack } from '../data/translations';
import { AppRoute, Language, VibeSettings } from '../types';

interface TopBarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  vibe: VibeSettings;
  onUpdateVibe: (next: VibeSettings) => void;
  t: TranslationPack;
  onQuickExit: () => void;
  escPromptActive: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  route,
  onNavigate,
  lang,
  onChangeLang,
  vibe,
  onUpdateVibe,
  t,
  onQuickExit,
  escPromptActive,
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

  const navLinkClass = (active: boolean) =>
    `text-sm whitespace-nowrap shrink-0 px-1 py-1 transition-colors border-b-[1.5px] ${
      active
        ? 'border-[#6D1D8E] dark:border-[#B8A9E6] font-semibold text-[#231B2E] dark:text-[#F2ECF9]'
        : 'border-transparent text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#FAF7FC]/95 dark:bg-[#15121D]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[52px] sm:h-16 flex items-center justify-between gap-3">
        {/* Left: Brand */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="flex items-center gap-2.5 text-left group focus-visible:outline-2 focus-visible:outline-[#7C4DBA] rounded-lg shrink-0"
        >
          <span className="h-9 w-11 rounded-xl bg-white p-0.5 border border-[#E3DAF0] dark:border-[#352D48] flex items-center justify-center overflow-hidden shrink-0">
            <img
              src="/assets/aistudio/image_4d4921fe.png"
              alt="The Project Us Network logo"
              className="w-full h-full object-contain"
            />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm sm:text-base font-bold tracking-tight text-[#231B2E] dark:text-[#F2ECF9] whitespace-nowrap">
              {t.brandName}
            </span>
            <span className="hidden sm:block text-[11px] text-[#5F5570] dark:text-[#B6ABC9] whitespace-nowrap">
              {t.brandSub}
            </span>
          </div>
        </button>

        {/* Center nav links (wide desktop) */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-5">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className={navLinkClass(route.page === 'home')}
          >
            {t.navHome}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'talk' })}
            className={navLinkClass(route.page === 'talk' || route.page === 'chat')}
          >
            {t.navTalk}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'rooms' })}
            className={navLinkClass(route.page === 'rooms')}
          >
            {t.navRooms}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'wall' })}
            className={navLinkClass(route.page === 'wall')}
          >
            {t.navWall}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            className={navLinkClass(route.page === 'about')}
          >
            {t.navAbout}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'involved' })}
            className={navLinkClass(route.page === 'involved')}
          >
            {t.navInvolved}
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* 1. Language Switcher */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => {
                setLangOpen((v) => !v);
                setVibeOpen(false);
              }}
              aria-label="Language switcher"
              className="h-9 px-2.5 sm:px-3 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs sm:text-sm font-medium text-[#231B2E] dark:text-[#F2ECF9] flex items-center gap-1.5 hover:border-[#9B7EDB] transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-[#7C4DBA] dark:text-[#B8A9E6] shrink-0" />
              <span className="hidden sm:inline">{LANGUAGE_LABELS[lang]}</span>
              <span className="sm:hidden uppercase text-[11px]">{lang}</span>
            </button>

            {langOpen && (
              <div className="absolute end-0 mt-2 w-44 zine-card p-1.5 shadow-lg">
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

          {/* 2. Vibe & Accessibility Popover */}
          <div className="relative" ref={vibeRef}>
            <button
              type="button"
              onClick={() => {
                setVibeOpen((v) => !v);
                setLangOpen(false);
              }}
              aria-label={t.vibeButton}
              className="h-9 px-2.5 sm:px-3 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs sm:text-sm font-medium text-[#231B2E] dark:text-[#F2ECF9] flex items-center gap-1.5 hover:border-[#9B7EDB] transition-colors whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#7C4DBA] dark:text-[#B8A9E6] shrink-0" />
              <span className="hidden lg:inline">{t.vibeButton}</span>
            </button>

            {vibeOpen && (
              <div className="absolute end-0 mt-2 w-72 zine-card p-4 shadow-xl space-y-3.5">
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

          {/* 3. Quick Exit (Esc x2) */}
          <button
            type="button"
            onClick={onQuickExit}
            title={t.quickExitHint}
            className="h-9 px-2.5 lg:px-3 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-xs lg:text-sm font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            <span>
              {escPromptActive ? (
                'press esc again →'
              ) : (
                <>
                  <span className="xl:hidden">quick exit</span>
                  <span className="hidden xl:inline">{t.quickExit}</span>
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
