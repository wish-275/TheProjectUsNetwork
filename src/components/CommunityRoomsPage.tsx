import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Dices,
  Eye,
  EyeOff,
  Flag,
  Heart,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { containsCrisisKeyword } from '../data/seedData';
import { TranslationPack } from '../data/translations';
import { CommunityPost, ReactionKey, RoomTopic } from '../types';
import { formatRelativeTime, randomHandle } from '../utils/storage';
import { SafetyGuardrail } from './SafetyGuardrail';

interface CommunityRoomsPageProps {
  posts: CommunityPost[];
  hiddenPostIds: string[];
  flaggedPostIds: string[];
  activeTopic: RoomTopic;
  onChangeTopic: (topic: RoomTopic) => void;
  onCreatePost: (topic: RoomTopic, handle: string, text: string, isHeavy: boolean) => void;
  onToggleReaction: (postId: string, reaction: ReactionKey) => void;
  onAddReply: (postId: string, handle: string, text: string) => void;
  onHidePost: (postId: string) => void;
  onUnhidePost: (postId: string) => void;
  onFlagPost: (postId: string) => void;
  myReactions: Record<string, ReactionKey[]>;
  t: TranslationPack;
  onBack: () => void;
}

const TOPICS: RoomTopic[] = ['school', 'identity', 'family', 'hobbies', 'friendships'];

export const CommunityRoomsPage: React.FC<CommunityRoomsPageProps> = ({
  posts,
  hiddenPostIds,
  flaggedPostIds,
  activeTopic,
  onChangeTopic,
  onCreatePost,
  onToggleReaction,
  onAddReply,
  onHidePost,
  onUnhidePost,
  onFlagPost,
  myReactions,
  t,
  onBack,
}) => {
  const [handle, setHandle] = useState<string>(() => randomHandle());
  const [draft, setDraft] = useState('');
  const [isHeavy, setIsHeavy] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [openRepliesId, setOpenRepliesId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');
  const [rulesOpen, setRulesOpen] = useState(true);
  const [lastAction, setLastAction] = useState<{
    postId: string;
    type: 'hidden' | 'flagged';
  } | null>(null);

  const filteredPosts = posts.filter(
    (p) =>
      p.topic === activeTopic &&
      !hiddenPostIds.includes(p.id) &&
      !flaggedPostIds.includes(p.id)
  );
  const showPostSafety = containsCrisisKeyword(draft);
  const showReplySafety = containsCrisisKeyword(replyDraft);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    onCreatePost(activeTopic, handle, cleaned, isHeavy);
    setDraft('');
    setIsHeavy(false);
  };

  const handlePublishReply = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    const cleaned = replyDraft.trim();
    if (!cleaned) return;
    onAddReply(postId, handle, cleaned);
    setReplyDraft('');
  };

  return (
    <div className="space-y-7">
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
          {t.roomsTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#5F5570] dark:text-[#B6ABC9] max-w-2xl">
          {t.roomsSub}
        </p>
      </div>

      {/* Topic Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {TOPICS.map((topic) => {
          const active = activeTopic === topic;
          return (
            <button
              key={topic}
              type="button"
              onClick={() => onChangeTopic(topic)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border-[1.5px] ${
                active
                  ? 'bg-[#6D1D8E] text-white border-[#6D1D8E]'
                  : 'bg-white dark:bg-[#1E1A29] text-[#5F5570] dark:text-[#B6ABC9] border-[#E3DAF0] dark:border-[#352D48] hover:border-[#9B7EDB] hover:text-[#231B2E] dark:hover:text-[#F2ECF9]'
              }`}
            >
              {t.roomsTopics[topic]}
            </button>
          );
        })}
      </div>

      {/* Short Community Rules Card */}
      <div className="zine-card-soft overflow-hidden">
        <button
          type="button"
          aria-expanded={rulesOpen}
          onClick={() => setRulesOpen((v) => !v)}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-start"
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#231B2E] dark:text-[#F2ECF9]">
            <ShieldCheck className="w-4 h-4 text-[#6D1D8E] dark:text-[#B8A9E6] shrink-0" />
            <span>{t.rulesTitle}</span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-[#5F5570] dark:text-[#B6ABC9] transition-transform ${
              rulesOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {rulesOpen && (
          <ul className="px-5 pb-4 pt-0.5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm text-[#5F5570] dark:text-[#DFD7EC]">
            {t.rulesItems.map((rule) => (
              <li key={rule} className="leading-relaxed">
                · {rule}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* New Anonymous Post Composer */}
      <form onSubmit={handlePublish} className="zine-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="text-[#5F5570] dark:text-[#B6ABC9]">{t.postingAs}:</span>
            <span className="font-mono font-bold text-[#6D1D8E] dark:text-[#C7B3F2]">
              {handle}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setHandle((prev) => randomHandle(prev))}
            className="px-3 py-1.5 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#F2ECF9] dark:bg-[#272136] text-xs font-semibold text-[#231B2E] dark:text-[#F2ECF9] inline-flex items-center gap-1.5 hover:border-[#9B7EDB] transition-colors"
          >
            <Dices className="w-3.5 h-3.5 text-[#6D1D8E] dark:text-[#B8A9E6]" />
            <span>{t.rerollHandle}</span>
          </button>
        </div>

        <textarea
          rows={3}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={t.postPlaceholder}
          className="w-full resize-none px-4 py-3 rounded-2xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#FAF7FC] dark:bg-[#15121D] text-sm text-[#231B2E] dark:text-[#F2ECF9] placeholder:text-[#5F5570]/70 dark:placeholder:text-[#B6ABC9]/70 focus:outline-none focus:border-[#7C4DBA]"
        />

        <SafetyGuardrail visible={showPostSafety} t={t} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#5F5570] dark:text-[#B6ABC9] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isHeavy}
              onChange={(e) => setIsHeavy(e.target.checked)}
              className="w-4 h-4 rounded accent-[#6D1D8E]"
            />
            <span>{t.markHeavy}</span>
          </label>

          <button
            type="submit"
            disabled={!draft.trim()}
            className="px-4 py-2 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-40 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{t.postButton}</span>
          </button>
        </div>
      </form>

      {/* Hide / Flag feedback strip */}
      {lastAction && (
        <div className="rounded-2xl border-[1.5px] border-[#9B7EDB] bg-[#EFE9FA] dark:bg-[#272136] px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm">
          <span className="text-[#231B2E] dark:text-[#F2ECF9]">
            {lastAction.type === 'flagged' ? t.flaggedBanner : t.hiddenBanner}
          </span>
          {lastAction.type === 'hidden' && (
            <button
              type="button"
              onClick={() => {
                onUnhidePost(lastAction.postId);
                setLastAction(null);
              }}
              className="font-bold text-[#6D1D8E] dark:text-[#C7B3F2] hover:underline whitespace-nowrap"
            >
              {t.undoAction}
            </button>
          )}
        </div>
      )}

      {/* Posts Feed */}
      <div className="space-y-4">
        {filteredPosts.map((post) => {
          const isBlurred = post.isHeavy && !revealedIds[post.id];
          const userReacts = myReactions[post.id] || [];
          const repliesOpen = openRepliesId === post.id;

          return (
            <article key={post.id} className="zine-card p-5 space-y-4">
              {/* Quiet unboxed metadata line + hide/flag actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5F5570] dark:text-[#B6ABC9]">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-[#231B2E] dark:text-[#F2ECF9]">
                    {post.handle}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{formatRelativeTime(post.createdAt)}</span>
                  {post.isHeavy && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#8C3B7E] dark:text-[#D8B4E2]">heavy topic</span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  {post.isHeavy && revealedIds[post.id] && (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({ ...prev, [post.id]: false }))
                      }
                      className="px-2 py-1 rounded-lg inline-flex items-center gap-1 text-xs hover:text-[#231B2E] dark:hover:text-[#F2ECF9]"
                    >
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>blur</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onHidePost(post.id);
                      setLastAction({ postId: post.id, type: 'hidden' });
                    }}
                    className="px-2 py-1 rounded-lg inline-flex items-center gap-1 text-xs hover:bg-[#F2ECF9] dark:hover:bg-[#272136] hover:text-[#231B2E] dark:hover:text-[#F2ECF9] transition-colors"
                  >
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>{t.hidePost}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onFlagPost(post.id);
                      setLastAction({ postId: post.id, type: 'flagged' });
                    }}
                    className="px-2 py-1 rounded-lg inline-flex items-center gap-1 text-xs hover:bg-[#F2ECF9] dark:hover:bg-[#272136] hover:text-[#6D1D8E] dark:hover:text-[#C7B3F2] transition-colors"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>{t.flagPost}</span>
                  </button>
                </div>
              </div>

              {/* Post Body or Heavy Topic Blur Toggle */}
              {isBlurred ? (
                <button
                  type="button"
                  onClick={() =>
                    setRevealedIds((prev) => ({ ...prev, [post.id]: true }))
                  }
                  className="w-full relative overflow-hidden rounded-2xl border-[1.5px] border-dashed border-[#9B7EDB] bg-[#F2ECF9]/70 dark:bg-[#272136]/70 p-5 text-center space-y-2 hover:border-[#6D1D8E] transition-colors"
                >
                  <p className="text-sm text-[#5F5570] dark:text-[#B6ABC9] blur-sm select-none">
                    {post.text}
                  </p>
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#6D1D8E] text-white text-xs font-bold">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{t.heavyOverlay}</span>
                  </div>
                </button>
              ) : (
                <p className="text-sm sm:text-base text-[#231B2E] dark:text-[#F2ECF9] leading-relaxed whitespace-pre-wrap">
                  {post.text}
                </p>
              )}

              {/* Supportive Reactions + Reply Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { key: 'feelThis', label: t.reactFeelThis, icon: Heart },
                      { key: 'sendingHugs', label: t.reactHugs, icon: Sparkles },
                      { key: 'youGotThis', label: t.reactGotThis, icon: Sparkles },
                    ] as const
                  ).map(({ key, label }) => {
                    const active = userReacts.includes(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onToggleReaction(post.id, key)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                          active
                            ? 'border-[#6D1D8E] bg-[#EFE9FA] dark:bg-[#2D2440] text-[#6D1D8E] dark:text-[#F2ECF9] font-semibold'
                            : 'border-[#E3DAF0] dark:border-[#352D48] text-[#5F5570] dark:text-[#B6ABC9] hover:border-[#9B7EDB] hover:text-[#231B2E] dark:hover:text-[#F2ECF9]'
                        }`}
                      >
                        <span>{label}</span>
                        <span className="tabular-nums opacity-80">{post.reactions[key]}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setOpenRepliesId(repliesOpen ? null : post.id);
                    setReplyDraft('');
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#6D1D8E] dark:hover:text-[#F2ECF9] inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>
                    {t.replyToggle}
                    {post.replies.length > 0 ? ` (${post.replies.length})` : ''}
                  </span>
                </button>
              </div>

              {/* Replies drawer */}
              {repliesOpen && (
                <div className="pt-3 border-t border-[#E3DAF0] dark:border-[#352D48] space-y-3">
                  {post.replies.map((rep) => (
                    <div
                      key={rep.id}
                      className="rounded-xl bg-[#F2ECF9]/70 dark:bg-[#272136]/70 px-3.5 py-2.5 text-xs sm:text-sm space-y-1"
                    >
                      <div className="flex items-center gap-2 text-[11px] text-[#5F5570] dark:text-[#B6ABC9]">
                        <span className="font-mono font-semibold text-[#231B2E] dark:text-[#F2ECF9]">
                          {rep.handle}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{formatRelativeTime(rep.createdAt)}</span>
                      </div>
                      <p className="text-[#231B2E] dark:text-[#DFD7EC] leading-relaxed">
                        {rep.text}
                      </p>
                    </div>
                  ))}

                  <form onSubmit={(e) => handlePublishReply(e, post.id)} className="space-y-2">
                    <SafetyGuardrail visible={showReplySafety} t={t} />
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={replyDraft}
                        onChange={(e) => setReplyDraft(e.target.value)}
                        placeholder={t.replyPlaceholder}
                        className="flex-1 px-3.5 py-2 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#FAF7FC] dark:bg-[#15121D] text-xs sm:text-sm text-[#231B2E] dark:text-[#F2ECF9] focus:outline-none focus:border-[#7C4DBA]"
                      />
                      <button
                        type="submit"
                        disabled={!replyDraft.trim()}
                        className="px-3.5 py-2 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-xs font-bold disabled:opacity-40 transition-colors"
                      >
                        {t.replySend}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
