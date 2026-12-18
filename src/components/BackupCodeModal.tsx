import React, { useState } from 'react';
import { KeyRound, X } from 'lucide-react';
import { TranslationPack } from '../data/translations';

interface BackupCodeModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitCode: (code: string) => boolean;
  t: TranslationPack;
}

export const BackupCodeModal: React.FC<BackupCodeModalProps> = ({
  open,
  onClose,
  onSubmitCode,
  t,
}) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onSubmitCode(code.trim().toLowerCase());
    if (ok) {
      setCode('');
      setError(false);
      onClose();
    } else {
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#231B2E]/45 backdrop-blur-xs">
      <div className="w-full max-w-md zine-card p-6 space-y-4 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-5 h-5 text-[#6D1D8E] dark:text-[#B8A9E6]" />
            <h3 className="text-lg font-bold text-[#231B2E] dark:text-[#F2ECF9]">
              {t.backupModalTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="close"
            className="p-1.5 rounded-xl text-[#5F5570] dark:text-[#B6ABC9] hover:bg-[#F2ECF9] dark:hover:bg-[#272136]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#5F5570] dark:text-[#B6ABC9] leading-relaxed">
          {t.backupModalDesc}
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError(false);
            }}
            placeholder={t.backupModalPlaceholder}
            className="w-full px-4 py-2.5 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#FAF7FC] dark:bg-[#15121D] text-[#231B2E] dark:text-[#F2ECF9] text-sm font-mono focus:outline-none focus:border-[#7C4DBA]"
          />

          <div className="text-[11px] text-[#5F5570] dark:text-[#B6ABC9]">
            tip: starter sample codes you can test include <span className="font-mono">cloud-418</span>,{' '}
            <span className="font-mono">rain-209</span>, or <span className="font-mono">star-861</span>.
          </div>

          {error && (
            <p className="text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
              {t.backupModalNotFound}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-[#5F5570] dark:text-[#B6ABC9] hover:bg-[#F2ECF9] dark:hover:bg-[#272136]"
            >
              cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-xs font-bold transition-colors"
            >
              {t.backupModalSubmit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
