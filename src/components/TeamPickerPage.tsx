import React from 'react';
import { ArrowLeft, BookOpen, KeyRound, MoonStar } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/seedData';
import { TranslationPack } from '../data/translations';
import { TeamMemberId } from '../types';
import { TeamAvatar } from './ZineAvatars';

interface TeamPickerPageProps {
  t: TranslationPack;
  onSelectTarget: (target: TeamMemberId | 'unassigned') => void;
  onOpenBackupModal: () => void;
  onBack: () => void;
}

export const TeamPickerPage: React.FC<TeamPickerPageProps> = ({
  t,
  onSelectTarget,
  onOpenBackupModal,
  onBack,
}) => {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.navHome}</span>
        </button>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#231B2E] dark:text-[#F2ECF9] [text-wrap:balance]">
          {t.meetTeamTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#5F5570] dark:text-[#B6ABC9] max-w-2xl leading-relaxed">
          {t.meetTeamSub}
        </p>
      </div>

      {/* Peer Listener Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {TEAM_MEMBERS.filter((m) => m.id !== 'teesha').map((member) => {
          const isTonight = member.status === 'tonight';
          return (
            <div
              key={member.id}
              className="zine-card p-5 sm:p-6 flex flex-col justify-between gap-5 hover:border-[#9B7EDB] transition-colors"
            >
              <div className="space-y-4">
                {/* Header row */}
                <div className="flex items-start gap-4">
                  <TeamAvatar id={member.id} className="w-16 h-16 shrink-0" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h2 className="text-xl font-bold text-[#231B2E] dark:text-[#F2ECF9]">
                        {member.name}
                      </h2>
                      <span className="text-xs text-[#5F5570] dark:text-[#B6ABC9]">
                        {member.age}
                        {member.pronouns ? ` · ${member.pronouns}` : ''}
                      </span>
                    </div>

                    {/* Status with explicit icon + text */}
                    <div
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        isTonight
                          ? 'text-[#6D1D8E] dark:text-[#C7B3F2]'
                          : 'text-[#8C5B8F] dark:text-[#D8B4E2]'
                      }`}
                    >
                      {isTonight ? (
                        <MoonStar className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{isTonight ? t.statusTonight : t.statusExams}</span>
                    </div>
                  </div>
                </div>

                {/* What you can talk about */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-[#6D1D8E] dark:text-[#C7B3F2]">
                    {t.talkTopicsLabel}
                  </div>
                  <p className="text-sm text-[#231B2E] dark:text-[#DFD7EC] leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                {/* Unboxed topic metadata */}
                <div className="text-xs text-[#5F5570] dark:text-[#B6ABC9]">
                  {member.topics.join(' · ')}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectTarget(member.id)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-sm font-bold transition-colors"
              >
                {t.talkToLabel} {member.name} →
              </button>
            </div>
          );
        })}
      </div>

      {/* Whoever is free option */}
      <div className="zine-card-soft p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <TeamAvatar id="unassigned" className="w-14 h-14 shrink-0 text-[#231B2E] dark:text-[#F2ECF9]" />
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[#231B2E] dark:text-[#F2ECF9]">
              {t.whoeverCardTitle}
            </h2>
            <p className="text-sm text-[#5F5570] dark:text-[#B6ABC9] max-w-xl leading-relaxed">
              {t.whoeverCardDesc}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onSelectTarget('unassigned')}
          className="px-5 py-2.5 rounded-xl bg-[#B8A9E6] hover:bg-[#A794DF] text-[#1E142B] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
        >
          {t.whoeverCardCta}
        </button>
      </div>

      {/* Quiet backup-code entry placed naturally in the chat flow */}
      <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#5F5570] dark:text-[#B6ABC9] border-t border-[#E3DAF0] dark:border-[#352D48] pt-5">
        <span>switching from another phone or browser and already have a saved chat code?</span>
        <button
          type="button"
          onClick={onOpenBackupModal}
          className="inline-flex items-center gap-1.5 font-semibold text-[#6D1D8E] dark:text-[#C7B3F2] hover:underline underline-offset-4"
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span>{t.openBackupCode}</span>
        </button>
      </div>
    </div>
  );
};
