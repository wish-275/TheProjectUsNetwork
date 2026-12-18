import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Copy, Download, Send } from 'lucide-react';
import { containsCrisisKeyword, TEAM_MEMBERS } from '../data/seedData';
import { TranslationPack } from '../data/translations';
import { PrivateThread } from '../types';
import { downloadBackupCodeCard, formatRelativeTime } from '../utils/storage';
import { SafetyGuardrail } from './SafetyGuardrail';
import { TeamAvatar } from './ZineAvatars';

interface ChatThreadPageProps {
  thread: PrivateThread;
  t: TranslationPack;
  isDark: boolean;
  onSendMessage: (threadId: string, text: string) => void;
  onUpdateTeenName: (threadId: string, name: string) => void;
  onBack: () => void;
}

export const ChatThreadPage: React.FC<ChatThreadPageProps> = ({
  thread,
  t,
  isDark,
  onSendMessage,
  onUpdateTeenName,
  onBack,
}) => {
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const teammate =
    thread.assignedTo !== 'unassigned'
      ? TEAM_MEMBERS.find((m) => m.id === thread.assignedTo)
      : null;

  const teammateLabel = teammate
    ? `${teammate.name} (${teammate.age}${teammate.pronouns ? `, ${teammate.pronouns}` : ''})`
    : t.whoeverFreeName;

  const showSafety = containsCrisisKeyword(draft);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thread.messages.length]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(thread.backupCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    onSendMessage(thread.id, cleaned);
    setDraft('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.chatBack}</span>
        </button>

        <div className="text-xs text-[#5F5570] dark:text-[#B6ABC9]">{t.chatSavedLocal}</div>
      </div>

      {/* Main Chat Index Card */}
      <div className="zine-card overflow-hidden flex flex-col">
        {/* Chat Header */}
        <div className="p-4 sm:p-5 border-b-[1.5px] border-[#E3DAF0] dark:border-[#352D48] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F2ECF9]/70 dark:bg-[#272136]/70">
          <div className="flex items-center gap-3.5">
            <TeamAvatar
              id={teammate ? teammate.id : 'unassigned'}
              className="w-12 h-12 shrink-0 text-[#231B2E] dark:text-[#F2ECF9]"
            />
            <div>
              <h1 className="text-base sm:text-lg font-bold text-[#231B2E] dark:text-[#F2ECF9]">
                {teammate ? teammate.name : t.whoeverFreeName}
              </h1>
              <div className="text-xs text-[#5F5570] dark:text-[#B6ABC9]">
                {teammate
                  ? `${teammate.age}${teammate.pronouns ? ` · ${teammate.pronouns}` : ''} · ${
                      teammate.status === 'tonight' ? t.statusTonight : t.statusExams
                    }`
                  : t.whoeverCardDesc}
              </div>
            </div>
          </div>

          {/* Backup Code Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs flex items-center gap-2">
              <span className="text-[#5F5570] dark:text-[#B6ABC9]">{t.chatBackupLabel}</span>
              <span className="font-mono font-bold text-[#231B2E] dark:text-[#F2ECF9]">
                {thread.backupCode}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="text-[#6D1D8E] dark:text-[#C7B3F2] font-semibold inline-flex items-center gap-1 hover:underline"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t.chatCopied : t.chatCopyCode}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => downloadBackupCodeCard(thread.backupCode, teammateLabel, isDark)}
              className="px-3 py-1.5 rounded-xl border-[1.5px] border-[#9B7EDB] bg-[#EFE9FA] dark:bg-[#2D2440] text-xs font-semibold text-[#231B2E] dark:text-[#F2ECF9] inline-flex items-center gap-1.5 hover:border-[#6D1D8E] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.chatSaveCard}</span>
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="p-4 sm:p-6 space-y-4 min-h-[340px] max-h-[520px] overflow-y-auto">
          {thread.messages.length === 0 ? (
            <div className="h-56 flex items-center justify-center text-center px-4">
              <p className="text-sm text-[#5F5570] dark:text-[#B6ABC9] max-w-md leading-relaxed">
                {t.chatEmptyHint}
              </p>
            </div>
          ) : (
            thread.messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[11px] font-semibold text-[#5F5570] dark:text-[#B6ABC9] mb-1 px-1">
                    {isUser
                      ? thread.teenName?.trim() || t.chatAnonLabel
                      : msg.senderName || teammate?.name || t.whoeverFreeName}
                  </span>
                  <div
                    className={`max-w-[84%] sm:max-w-[75%] px-4 py-3 rounded-[18px] text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#6D1D8E] text-white font-medium rounded-br-sm'
                        : 'bg-[#F2ECF9] dark:bg-[#272136] text-[#231B2E] dark:text-[#F2ECF9] border border-[#E3DAF0] dark:border-[#352D48] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[11px] text-[#5F5570] dark:text-[#B6ABC9] mt-1 px-1 tabular-nums">
                    {formatRelativeTime(msg.timestamp)}
                  </span>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

        {/* Composer + Real-Time Safety Guardrail */}
        <form
          onSubmit={handleSend}
          className="p-4 sm:p-5 border-t-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#FAF7FC]/70 dark:bg-[#15121D]/50"
        >
          <SafetyGuardrail visible={showSafety} t={t} />

          <div className="mb-3 flex flex-wrap items-center gap-2">
            <label
              htmlFor="teen-chat-name"
              className="text-xs font-semibold text-[#5F5570] dark:text-[#B6ABC9] shrink-0"
            >
              {t.chatNameLabel}
            </label>
            <input
              id="teen-chat-name"
              type="text"
              maxLength={28}
              value={thread.teenName || ''}
              onChange={(e) => onUpdateTeenName(thread.id, e.target.value)}
              placeholder={t.chatNamePlaceholder}
              className="flex-1 min-w-[180px] max-w-xs px-3 py-1.5 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs text-[#231B2E] dark:text-[#F2ECF9] placeholder:text-[#5F5570]/70 dark:placeholder:text-[#B6ABC9]/70 focus:outline-none focus:border-[#7C4DBA]"
            />
          </div>

          <div className="flex items-end gap-2.5">
            <textarea
              rows={2}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={t.chatPlaceholder}
              className="flex-1 resize-none px-4 py-2.5 rounded-2xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-sm text-[#231B2E] dark:text-[#F2ECF9] placeholder:text-[#5F5570]/70 dark:placeholder:text-[#B6ABC9]/70 focus:outline-none focus:border-[#7C4DBA]"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="h-11 px-4 rounded-2xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-40 transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>{t.chatSend}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
