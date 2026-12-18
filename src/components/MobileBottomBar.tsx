import React from 'react';
import {
  HandHeart,
  Home,
  MessageCircleHeart,
  MessagesSquare,
  Sparkles,
  Users,
} from 'lucide-react';
import { TranslationPack } from '../data/translations';
import { AppRoute } from '../types';

interface MobileBottomBarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  t: TranslationPack;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  route,
  onNavigate,
  t,
}) => {
  if (route.page === 'team') return null;

  const isHome = route.page === 'home';
  const isTalk = route.page === 'talk' || route.page === 'chat';
  const isRooms = route.page === 'rooms';
  const isWall = route.page === 'wall';
  const isAbout = route.page === 'about';
  const isInvolved = route.page === 'involved';

  const tabClass = (active: boolean) =>
    `min-h-[44px] px-1 flex flex-col items-center justify-center gap-0.5 text-[10px] sm:text-[11px] transition-colors ${
      active
        ? 'text-[#6D1D8E] dark:text-[#C7B3F2] font-bold'
        : 'text-[#5F5570] dark:text-[#B6ABC9] font-medium hover:text-[#231B2E] dark:hover:text-[#F2ECF9]'
    }`;

  return (
    <nav
      aria-label="Bottom navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-15 border-t-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#FAF7FC]/95 dark:bg-[#15121D]/95 backdrop-blur-md grid grid-cols-6 items-center px-1 sm:px-3"
    >
      <button type="button" onClick={() => onNavigate({ page: 'home' })} className={tabClass(isHome)}>
        <Home className="w-5 h-5 shrink-0" />
        <span className="truncate max-w-full">{t.navHome}</span>
      </button>

      <button type="button" onClick={() => onNavigate({ page: 'talk' })} className={tabClass(isTalk)}>
        <MessageCircleHeart className="w-5 h-5 shrink-0" />
        <span className="truncate max-w-full">{t.navTalk}</span>
      </button>

      <button type="button" onClick={() => onNavigate({ page: 'rooms' })} className={tabClass(isRooms)}>
        <MessagesSquare className="w-5 h-5 shrink-0" />
        <span className="truncate max-w-full">{t.navRooms}</span>
      </button>

      <button type="button" onClick={() => onNavigate({ page: 'wall' })} className={tabClass(isWall)}>
        <Sparkles className="w-5 h-5 shrink-0" />
        <span className="truncate max-w-full">{t.navWall}</span>
      </button>

      <button type="button" onClick={() => onNavigate({ page: 'about' })} className={tabClass(isAbout)}>
        <Users className="w-5 h-5 shrink-0" />
        <span className="truncate max-w-full">{t.navAbout}</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate({ page: 'involved' })}
        className={tabClass(isInvolved)}
      >
        <HandHeart className="w-5 h-5 shrink-0" />
        <span className="truncate max-w-full">{t.navInvolved}</span>
      </button>
    </nav>
  );
};
