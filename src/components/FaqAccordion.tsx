import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/seedData';
import { TranslationPack } from '../data/translations';

export const FaqAccordion: React.FC<{ t: TranslationPack }> = ({ t }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#231B2E] dark:text-[#F2ECF9]">
          {t.faqTitle}
        </h2>
        <p className="text-sm text-[#5F5570] dark:text-[#B6ABC9] mt-1">{t.faqSub}</p>
      </div>

      <div className="zine-card divide-y divide-[#E3DAF0] dark:divide-[#352D48] overflow-hidden">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full px-5 py-4 text-start flex items-center justify-between gap-4 hover:bg-[#F2ECF9]/60 dark:hover:bg-[#272136]/60 transition-colors"
              >
                <span className="text-sm sm:text-base font-semibold text-[#231B2E] dark:text-[#F2ECF9]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#5F5570] dark:text-[#B6ABC9] shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-sm text-[#5F5570] dark:text-[#DFD7EC] leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
