import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Globe,
  Mail,
  Megaphone,
  MessageCircleHeart,
  MessagesSquare,
  Send,
} from 'lucide-react';
import { COFOUNDER_GMAILS } from '../data/seedData';
import { TranslationPack } from '../data/translations';
import { FounderMessage, VolunteerDraft, VolunteerRole } from '../types';
import {
  loadFounderMessages,
  loadVolunteerDraft,
  saveFounderMessages,
  saveVolunteerDraft,
} from '../utils/storage';

interface GetInvolvedPageProps {
  t: TranslationPack;
  onBack: () => void;
  onSubmitVolunteer: (draft: VolunteerDraft, roleTitle: string) => void;
}

const ROLE_IDS: VolunteerRole[] = ['listener', 'moderator', 'social', 'translator'];

function buildGmailComposeUrl(to: string, subject: string, body: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    to
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function buildMailtoUrl(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const GetInvolvedPage: React.FC<GetInvolvedPageProps> = ({
  t,
  onBack,
  onSubmitVolunteer,
}) => {
  const [draft, setDraft] = useState<VolunteerDraft>(() => loadVolunteerDraft());
  const [formSentNotice, setFormSentNotice] = useState(false);
  const [formWarn, setFormWarn] = useState(false);

  const [founderText, setFounderText] = useState('');
  const [founderHistory, setFounderHistory] = useState<FounderMessage[]>(() =>
    loadFounderMessages()
  );
  const [founderWarning, setFounderWarning] = useState(false);
  const [founderSentNotice, setFounderSentNotice] = useState(false);

  const recipient = COFOUNDER_GMAILS.join(',');

  const updateField = <K extends keyof VolunteerDraft>(key: K, value: VolunteerDraft[K]) => {
    const next = { ...draft, [key]: value };
    setDraft(next);
    saveVolunteerDraft(next);
    setFormSentNotice(false);
    if (key === 'contact') setFormWarn(false);
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.contact.trim()) {
      setFormWarn(true);
      setFormSentNotice(false);
      return;
    }
    const roleTitle = t.involvedRoles[draft.role].title;
    onSubmitVolunteer(draft, roleTitle);
    const cleared: VolunteerDraft = {
      ...draft,
      nickname: '',
      contact: '',
      note: '',
      savedAt: Date.now(),
    };
    setDraft(cleared);
    saveVolunteerDraft(cleared);
    setFormWarn(false);
    setFormSentNotice(true);
  };

  const { founderGmailHref, founderMailtoHref } = useMemo(() => {
    const subject = 'Message for The Project Us Network';
    const body = founderText.trim();
    return {
      founderGmailHref: buildGmailComposeUrl(recipient, subject, body),
      founderMailtoHref: buildMailtoUrl(recipient, subject, body),
    };
  }, [founderText, recipient]);

  const handleRecordFounderSend = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const trimmed = founderText.trim();
    if (!trimmed) {
      e.preventDefault();
      setFounderWarning(true);
      setFounderSentNotice(false);
      return;
    }

    const nextHistory: FounderMessage[] = [
      { id: `fm-${Date.now()}`, text: trimmed, createdAt: Date.now() },
      ...founderHistory,
    ].slice(0, 10);
    setFounderHistory(nextHistory);
    saveFounderMessages(nextHistory);
    setFounderWarning(false);
    setFounderSentNotice(true);
  };

  const roleIcon = (role: VolunteerRole) => {
    switch (role) {
      case 'listener':
        return MessageCircleHeart;
      case 'moderator':
        return MessagesSquare;
      case 'social':
        return Megaphone;
      case 'translator':
        return Globe;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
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
          {t.involvedTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#5F5570] dark:text-[#B6ABC9] max-w-2xl leading-relaxed">
          {t.involvedSub}
        </p>
      </div>

      {/* 1. Single Role Selector (4 cards) */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-[#5F5570] dark:text-[#B6ABC9]">
          {t.involvedRolesTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ROLE_IDS.map((roleId) => {
            const Icon = roleIcon(roleId);
            const selected = draft.role === roleId;
            const info = t.involvedRoles[roleId];
            return (
              <button
                key={roleId}
                type="button"
                onClick={() => updateField('role', roleId)}
                className={`p-5 rounded-[20px] border-[1.5px] text-start flex flex-col gap-2.5 transition-colors ${
                  selected
                    ? 'border-[#6D1D8E] bg-[#EFE9FA] dark:bg-[#2D2440]'
                    : 'border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] hover:border-[#9B7EDB]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon
                    className={`w-5 h-5 ${
                      selected
                        ? 'text-[#6D1D8E] dark:text-[#C7B3F2]'
                        : 'text-[#7C4DBA] dark:text-[#B8A9E6]'
                    }`}
                  />
                  {selected && (
                    <span className="text-xs font-bold text-[#6D1D8E] dark:text-[#C7B3F2]">
                      selected
                    </span>
                  )}
                </div>
                <div className="text-base font-bold text-[#231B2E] dark:text-[#F2ECF9]">
                  {info.title}
                </div>
                <p className="text-sm text-[#5F5570] dark:text-[#B6ABC9] leading-relaxed">
                  {info.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. "Tell us a bit" Form -> Sends to Joshita's Team Inbox */}
      <form onSubmit={handleVolunteerSubmit} className="zine-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-bold tracking-tight text-[#231B2E] dark:text-[#F2ECF9]">
            {t.tellUsTitle}
          </h2>
          <span className="text-xs sm:text-sm font-semibold text-[#6D1D8E] dark:text-[#C7B3F2]">
            {t.selectedRolePrefix} {t.involvedRoles[draft.role].title}
          </span>
        </div>

        {/* First name or nickname */}
        <div className="space-y-1.5">
          <label
            htmlFor="vol-nickname"
            className="block text-sm font-semibold text-[#231B2E] dark:text-[#F2ECF9]"
          >
            {t.involvedNameLabel}
          </label>
          <input
            id="vol-nickname"
            type="text"
            value={draft.nickname}
            onChange={(e) => updateField('nickname', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#15121D] text-sm text-[#231B2E] dark:text-[#F2ECF9] focus:outline-none focus:border-[#7C4DBA]"
          />
        </div>

        {/* Instagram handle or email */}
        <div className="space-y-1.5">
          <label
            htmlFor="vol-contact"
            className="block text-sm font-semibold text-[#231B2E] dark:text-[#F2ECF9]"
          >
            {t.contactLabel}
          </label>
          <input
            id="vol-contact"
            type="text"
            value={draft.contact}
            onChange={(e) => updateField('contact', e.target.value)}
            placeholder={t.contactPlaceholder}
            className="w-full px-3.5 py-2.5 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#15121D] text-sm text-[#231B2E] dark:text-[#F2ECF9] focus:outline-none focus:border-[#7C4DBA]"
          />
          <p className="text-xs text-[#5F5570] dark:text-[#B6ABC9]">{t.contactHint}</p>
        </div>

        {/* Anything else? (optional) */}
        <div className="space-y-1.5">
          <label
            htmlFor="vol-note"
            className="block text-sm font-semibold text-[#231B2E] dark:text-[#F2ECF9]"
          >
            {t.anythingElseLabel}{' '}
            <span className="font-normal text-[#5F5570] dark:text-[#B6ABC9]">
              {t.anythingElseOptional}
            </span>
          </label>
          <textarea
            id="vol-note"
            rows={4}
            value={draft.note}
            onChange={(e) => updateField('note', e.target.value)}
            placeholder={t.anythingElsePlaceholder}
            className="w-full px-3.5 py-2.5 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#15121D] text-sm text-[#231B2E] dark:text-[#F2ECF9] focus:outline-none focus:border-[#7C4DBA]"
          />
        </div>

        <p className="text-xs text-[#5F5570] dark:text-[#B6ABC9]">{t.under16Note}</p>

        {formWarn && (
          <p className="text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
            {t.volunteerContactWarn}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#7C4DBA] hover:bg-[#6D1D8E] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>{t.sendButton}</span>
          </button>

          {formSentNotice && (
            <span className="text-xs font-medium text-[#6D1D8E] dark:text-[#C7B3F2] inline-flex items-center gap-1.5">
              <Check className="w-4 h-4" />
              <span>{t.sentConfirm}</span>
            </span>
          )}
        </div>
      </form>

      {/* 3. Direct Open Text Box -> Sends to dwisha.275@gmail.com */}
      <section className="zine-card-soft p-6 sm:p-8 space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-lg font-bold text-[#231B2E] dark:text-[#F2ECF9]">
            <Mail className="w-5 h-5 text-[#6D1D8E] dark:text-[#B8A9E6] shrink-0" />
            <h2>{t.founderBoxTitle}</h2>
          </div>
          <p className="text-sm text-[#5F5570] dark:text-[#B6ABC9] leading-relaxed">
            {t.founderBoxSub}
          </p>
        </div>

        <textarea
          rows={4}
          value={founderText}
          onChange={(e) => {
            setFounderText(e.target.value);
            setFounderWarning(false);
            setFounderSentNotice(false);
          }}
          placeholder={t.founderBoxPlaceholder}
          className="w-full resize-none px-4 py-3 rounded-2xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-sm text-[#231B2E] dark:text-[#F2ECF9] focus:outline-none focus:border-[#7C4DBA]"
        />

        {founderWarning && (
          <p className="text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
            {t.founderBoxEmptyWarn}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={founderGmailHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleRecordFounderSend}
            className="px-5 py-2.5 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>{t.founderBoxGmailCta}</span>
          </a>

          <a
            href={founderMailtoHref}
            onClick={handleRecordFounderSend}
            className="text-xs sm:text-sm font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#6D1D8E] dark:hover:text-[#F2ECF9] underline underline-offset-4"
          >
            {t.founderBoxMailtoCta}
          </a>

          {founderSentNotice && (
            <span className="text-xs font-medium text-[#6D1D8E] dark:text-[#C7B3F2] inline-flex items-center gap-1">
              <Check className="w-3.5 h-3.5" />
              <span>{t.founderBoxSentNote}</span>
            </span>
          )}
        </div>
      </section>
    </div>
  );
};
