import React from 'react';
import { ExternalLink, Lock, ShieldAlert } from 'lucide-react';
import { TranslationPack } from '../data/translations';
import { AppRoute } from '../types';

interface CrisisFooterProps {
  t: TranslationPack;
  onNavigate: (route: AppRoute) => void;
}

export const CrisisFooter: React.FC<CrisisFooterProps> = ({ t, onNavigate }) => {
  return (
    <footer className="mt-14 border-t-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#F2ECF9] dark:bg-[#1A1624]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 space-y-5">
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

        <div className="pt-4 border-t border-[#E3DAF0] dark:border-[#352D48] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5F5570] dark:text-[#B6ABC9]">
          <p className="max-w-2xl leading-relaxed">{t.crisisReminder}</p>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'team' })}
            className="inline-flex items-center gap-1.5 font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#6D1D8E] dark:hover:text-[#F2ECF9] underline underline-offset-4 self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <Lock className="w-3 h-3" />
            <span>{t.teamLoginLink}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
