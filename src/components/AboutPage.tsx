import React from 'react';
import { ArrowLeft, MessageCircleHeart } from 'lucide-react';
import { ABOUT_CREW_CARDS } from '../data/seedData';
import { TranslationPack } from '../data/translations';
import { TeamAvatar } from './ZineAvatars';

interface AboutPageProps {
  t: TranslationPack;
  onBack: () => void;
  onTalk: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ t, onBack, onTalk }) => {
  return (
    <div className="space-y-7">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.navHome}</span>
        </button>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#231B2E] dark:text-[#F2ECF9]">
          {t.aboutTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#5F5570] dark:text-[#B6ABC9] max-w-2xl leading-relaxed">
          {t.aboutSub}
        </p>
      </div>

      {/* 4 About Us Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ABOUT_CREW_CARDS.map((person) => (
          <article
            key={person.id}
            className="zine-card p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <TeamAvatar id={person.id} className="w-14 h-14 shrink-0" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h2 className="text-lg font-bold text-[#231B2E] dark:text-[#F2ECF9]">
                      {person.name}
                    </h2>
                    <span className="text-xs text-[#5F5570] dark:text-[#B6ABC9]">
                      {person.age}
                      {person.pronouns ? ` · ${person.pronouns}` : ''}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#6D1D8E] dark:text-[#C7B3F2] mt-0.5">
                    {person.roleLabel}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#231B2E] dark:text-[#DFD7EC] leading-relaxed">
                {person.aboutMe}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F2ECF9] dark:bg-[#272136] p-4 space-y-1.5 border border-[#E3DAF0] dark:border-[#352D48]">
              <div className="text-xs font-bold text-[#6D1D8E] dark:text-[#C7B3F2]">
                {t.aboutWhyLabel}
              </div>
              <p className="text-xs sm:text-sm text-[#5F5570] dark:text-[#DFD7EC] leading-relaxed">
                {person.whyIDoThis}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Gentle Talk 1-on-1 redirect */}
      <div className="zine-card-soft p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#1E1A29] border border-[#E3DAF0] dark:border-[#352D48] flex items-center justify-center shrink-0">
            <MessageCircleHeart className="w-5 h-5 text-[#6D1D8E] dark:text-[#B8A9E6]" />
          </div>
          <div className="space-y-0.5">
            <h2 className="text-base font-bold text-[#231B2E] dark:text-[#F2ECF9]">
              {t.aboutTalkTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#5F5570] dark:text-[#B6ABC9] leading-relaxed">
              {t.aboutTalkDesc}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onTalk}
          className="px-4 py-2.5 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          {t.aboutTalkCta}
        </button>
      </div>
    </div>
  );
};
