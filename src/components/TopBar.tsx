import React from 'react';
import { LogOut } from 'lucide-react';
import { TranslationPack } from '../data/translations';
import { AppRoute } from '../types';

interface TopBarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  t: TranslationPack;
  onQuickExit: () => void;
  escPromptActive: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  route,
  onNavigate,
  t,
  onQuickExit,
  escPromptActive,
}) => {
  const navLinkClass = (active: boolean) =>
    `text-sm whitespace-nowrap shrink-0 px-1.5 py-1 transition-colors border-b-[1.5px] ${
      active
        ? 'border-[#6D1D8E] dark:border-[#B8A9E6] font-semibold text-[#231B2E] dark:text-[#F2ECF9]'
        : 'border-transparent text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#FAF7FC]/95 dark:bg-[#15121D]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[52px] sm:h-16 flex items-center justify-between gap-4">
        {/* Left: Brand */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="flex items-center gap-2.5 text-left group focus-visible:outline-2 focus-visible:outline-[#7C4DBA] rounded-lg shrink-0"
        >
          <span className="h-9 w-12 dark:rounded-xl dark:bg-white dark:p-0.5 dark:border dark:border-[#352D48] flex items-center justify-center overflow-hidden shrink-0">
            <img
              src="/assets/aistudio/image_4d4921fe.png"
              alt="The Project Us Network logo"
              className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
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

        {/* Center nav links (wide desktop) — Doodle Wall moved to bottom bar */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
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

        {/* Right: Quick Exit only for an uncluttered header */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onQuickExit}
            title={t.quickExitHint}
            className="h-9 px-3 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            <span>
              {escPromptActive ? (
                'press esc again →'
              ) : (
                <>
                  <span className="sm:hidden">quick exit</span>
                  <span className="hidden sm:inline">{t.quickExit}</span>
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
