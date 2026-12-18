import React from 'react';
import { ExternalLink, HeartHandshake } from 'lucide-react';
import { TranslationPack } from '../data/translations';

interface SafetyGuardrailProps {
  visible: boolean;
  t: TranslationPack;
}

export const SafetyGuardrail: React.FC<SafetyGuardrailProps> = ({ visible, t }) => {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="support resources"
      className="mb-3 rounded-[18px] border-[1.5px] border-[#9B7EDB] bg-[#EFE9FA] dark:bg-[#272136] p-4 transition-all"
    >
      <div className="flex items-start gap-3">
        <HeartHandshake className="w-5 h-5 text-[#6D1D8E] dark:text-[#B8A9E6] shrink-0 mt-0.5" />
        <div className="space-y-2.5 text-sm">
          <div className="font-bold text-[#231B2E] dark:text-[#F2ECF9]">
            {t.safetyTitle}
          </div>
          <p className="text-xs sm:text-sm text-[#5F5570] dark:text-[#DFD7EC] leading-relaxed">
            {t.safetyBody}
          </p>
          <div className="flex flex-wrap gap-2 pt-0.5">
            <a
              href="https://findahelpline.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-xs font-semibold transition-colors"
            >
              <span>Find A Helpline (worldwide)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://kidshelpline.com.au"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-[1.5px] border-[#9B7EDB] bg-white dark:bg-[#1E1A29] text-[#231B2E] dark:text-[#F2ECF9] text-xs font-semibold hover:border-[#6D1D8E] transition-colors"
            >
              <span>Kids Helpline</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
