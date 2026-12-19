import React from 'react';
import { MessageCircleHeart, MessagesSquare } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/seedData';
import { TranslationPack } from '../data/translations';
import { AppRoute, PrivateThread } from '../types';
import { FaqAccordion } from './FaqAccordion';
import { TakeABreather } from './TakeABreather';

interface HomePageProps {
  t: TranslationPack;
  activeThread: PrivateThread | null;
  onNavigate: (route: AppRoute) => void;
  onSubmitDoodle: (imageDataUrl: string, caption: string, surface: 'light' | 'dark') => void;
  dataSaver: boolean;
  isDark: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  t,
  activeThread,
  onNavigate,
  onSubmitDoodle,
  dataSaver,
  isDark,
}) => {
  const teammateName = activeThread
    ? TEAM_MEMBERS.find((m) => m.id === activeThread.assignedTo)?.name || t.whoeverFreeName
    : null;

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Hero */}
      <section className="pt-2 sm:pt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-6 lg:gap-10">
        <div className="space-y-5 flex-1 min-w-0">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#231B2E] dark:text-[#F2ECF9] max-w-2xl leading-[1.12] [text-wrap:balance]">
            {t.heroTitle}
          </h1>

          <p className="text-base sm:text-lg text-[#5F5570] dark:text-[#C8BED8] max-w-2xl leading-relaxed">
            {t.heroSub}
          </p>

          {/* Smart Auto-Return Banner (only shown if user has already started a chat) */}
          {activeThread && teammateName && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'chat', threadId: activeThread.id })}
                className="px-4 py-2.5 rounded-2xl border-[1.5px] border-[#9B7EDB] bg-[#EFE9FA] dark:bg-[#272136] text-[#231B2E] dark:text-[#F2ECF9] text-xs sm:text-sm font-semibold text-start hover:border-[#6D1D8E] transition-colors"
              >
                {t.welcomeBackPrefix}{' '}
                <span className="underline underline-offset-4 text-[#6D1D8E] dark:text-[#C7B3F2]">
                  {teammateName}
                </span>{' '}
                {t.welcomeBackMid} ({t.welcomeBackAction})
              </button>
            </div>
          )}
        </div>

        {/* Hero brand illustration occupying open desktop right-hand space */}
        <div
          className="hidden md:flex shrink-0 items-center justify-center md:w-52 lg:w-64 dark:rounded-3xl dark:bg-white dark:p-4 dark:shadow-sm"
          aria-hidden="true"
        >
          <img
            src="/assets/aistudio/image_4d4921fe.png"
            alt=""
            className="w-full h-auto object-contain mix-blend-multiply dark:mix-blend-normal"
          />
        </div>
      </section>

      {/* Two Main Action Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {/* 1. Talk to someone on the team */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'talk' })}
          className="zine-card p-6 sm:p-7 text-start flex flex-col justify-between gap-6 hover:border-[#7C4DBA] transition-colors group"
        >
          <div className="space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-[#EFE9FA] dark:bg-[#2D2440] flex items-center justify-center">
              <MessageCircleHeart className="w-5 h-5 text-[#6D1D8E] dark:text-[#B8A9E6]" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#231B2E] dark:text-[#F2ECF9]">
              {t.actionTalkTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#5F5570] dark:text-[#B6ABC9] leading-relaxed">
              {t.actionTalkDesc}
            </p>
          </div>
          <div className="text-sm font-bold text-[#6D1D8E] dark:text-[#C7B3F2] group-hover:translate-x-0.5 transition-transform">
            {t.actionTalkCta}
          </div>
        </button>

        {/* 2. Go to the community rooms */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'rooms' })}
          className="zine-card p-6 sm:p-7 text-start flex flex-col justify-between gap-6 hover:border-[#9B7EDB] transition-colors group"
        >
          <div className="space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-[#F4EDFF] dark:bg-[#2D2440] flex items-center justify-center">
              <MessagesSquare className="w-5 h-5 text-[#7C4DBA] dark:text-[#B8A9E6]" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#231B2E] dark:text-[#F2ECF9]">
              {t.actionRoomsTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#5F5570] dark:text-[#B6ABC9] leading-relaxed">
              {t.actionRoomsDesc}
            </p>
          </div>
          <div className="text-sm font-bold text-[#7C4DBA] dark:text-[#B8A9E6] group-hover:translate-x-0.5 transition-transform">
            {t.actionRoomsCta}
          </div>
        </button>
      </section>

      {/* Take a Breather Interactive Mini-Card */}
      <TakeABreather
        t={t}
        dataSaver={dataSaver}
        isDark={isDark}
        onSubmitDoodle={onSubmitDoodle}
        onOpenWall={() => onNavigate({ page: 'wall' })}
      />

      {/* Fair Questions FAQ */}
      <FaqAccordion t={t} />
    </div>
  );
};
