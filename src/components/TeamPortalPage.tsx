import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRightLeft,
  CheckCircle2,
  Inbox,
  KeyRound,
  LogOut,
  Send,
  UserCheck,
} from 'lucide-react';
import { TEAM_MEMBERS } from '../data/seedData';
import { PrivateThread, TeamMemberId } from '../types';
import { formatRelativeTime } from '../utils/storage';
import { TeamAvatar } from './ZineAvatars';

interface TeamPortalPageProps {
  threads: PrivateThread[];
  loggedInMemberId: TeamMemberId | null;
  onLogin: (memberId: TeamMemberId, keepLoggedIn: boolean) => void;
  onLogout: () => void;
  onTeamReply: (threadId: string, memberId: TeamMemberId, text: string) => void;
  onClaimThread: (threadId: string, memberId: TeamMemberId) => void;
  onPassThread: (
    threadId: string,
    fromId: TeamMemberId,
    toId: TeamMemberId,
    note?: string
  ) => void;
  onBackHome: () => void;
}

export const TeamPortalPage: React.FC<TeamPortalPageProps> = ({
  threads,
  loggedInMemberId,
  onLogin,
  onLogout,
  onTeamReply,
  onClaimThread,
  onPassThread,
  onBackHome,
}) => {
  const [selectedProfile, setSelectedProfile] = useState<TeamMemberId>('kaawya');
  const [pinInput, setPinInput] = useState('');
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);
  const [pinError, setPinError] = useState('');

  const [tab, setTab] = useState<'mine' | 'unassigned'>('mine');
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  const [passOpen, setPassOpen] = useState(false);
  const [passTarget, setPassTarget] = useState<TeamMemberId>('dwisha');
  const [handoffNote, setHandoffNote] = useState('');

  const currentMember = useMemo(
    () => TEAM_MEMBERS.find((m) => m.id === loggedInMemberId) || null,
    [loggedInMemberId]
  );

  const myInboxThreads = useMemo(
    () =>
      threads
        .filter((th) => th.assignedTo === loggedInMemberId)
        .sort((a, b) => b.updatedAt - a.updatedAt),
    [threads, loggedInMemberId]
  );

  const unassignedThreads = useMemo(
    () =>
      threads
        .filter((th) => th.assignedTo === 'unassigned')
        .sort((a, b) => b.updatedAt - a.updatedAt),
    [threads]
  );

  const visibleList = tab === 'mine' ? myInboxThreads : unassignedThreads;
  const activeThread =
    visibleList.find((th) => th.id === activeThreadId) || visibleList[0] || null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const member = TEAM_MEMBERS.find((m) => m.id === selectedProfile);
    if (!member) return;
    if (pinInput.trim() === member.pin) {
      setPinError('');
      setPinInput('');
      onLogin(member.id, keepLoggedIn);
      setTab('mine');
    } else {
      setPinError(`incorrect pin for ${member.name} — please try again.`);
    }
  };

  if (!currentMember) {
    const picked = TEAM_MEMBERS.find((m) => m.id === selectedProfile)!;
    return (
      <div className="max-w-lg mx-auto space-y-6 pt-2">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>back to homepage</span>
        </button>

        <div className="zine-card p-6 sm:p-7 space-y-6">
          <div className="flex items-start gap-3.5">
            <span className="h-11 w-14 dark:rounded-xl dark:bg-white dark:p-1 dark:border dark:border-[#352D48] flex items-center justify-center overflow-hidden shrink-0">
              <img
                src="/assets/aistudio/image_4d4921fe.png"
                alt="The Project Us Network logo"
                className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
              />
            </span>
            <div className="space-y-1">
              <h1 className="text-2xl font-bold tracking-tight text-[#231B2E] dark:text-[#F2ECF9]">
                team inbox login
              </h1>
              <p className="text-sm text-[#5F5570] dark:text-[#B6ABC9]">
                pick your profile and enter your 4-digit pin. you only see messages addressed to you.
              </p>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-5">
            {/* Profile Selector */}
            <div className="grid grid-cols-2 gap-2.5">
              {TEAM_MEMBERS.map((m) => {
                const selected = m.id === selectedProfile;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setSelectedProfile(m.id);
                      setPinError('');
                    }}
                    className={`p-3 rounded-2xl border-[1.5px] flex items-center gap-3 text-start transition-colors ${
                      selected
                        ? 'border-[#6D1D8E] bg-[#EFE9FA] dark:bg-[#2D2440]'
                        : 'border-[#E3DAF0] dark:border-[#352D48] hover:border-[#9B7EDB]'
                    }`}
                  >
                    <TeamAvatar id={m.id} className="w-10 h-10 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#231B2E] dark:text-[#F2ECF9] truncate">
                        {m.name}
                      </div>
                      <div className="text-[11px] text-[#5F5570] dark:text-[#B6ABC9] truncate">
                        {m.role}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* PIN Input */}
            <div className="space-y-1.5">
              <label
                htmlFor="team-pin-input"
                className="text-xs font-semibold text-[#5F5570] dark:text-[#B6ABC9] flex items-center gap-1.5"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>4-digit pin for {picked.name}</span>
              </label>
              <input
                id="team-pin-input"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError('');
                }}
                placeholder="••••"
                className="w-full px-4 py-2.5 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#FAF7FC] dark:bg-[#15121D] text-base font-mono tracking-widest text-[#231B2E] dark:text-[#F2ECF9] focus:outline-none focus:border-[#7C4DBA]"
              />
              {pinError && (
                <p className="text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                  {pinError}
                </p>
              )}
            </div>

            <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#5F5570] dark:text-[#B6ABC9] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={keepLoggedIn}
                onChange={(e) => setKeepLoggedIn(e.target.checked)}
                className="w-4 h-4 rounded accent-[#6D1D8E]"
              />
              <span>keep me logged in on this device</span>
            </label>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-sm font-bold transition-colors"
            >
              open {picked.name}&apos;s inbox →
            </button>
          </form>
        </div>
      </div>
    );
  }

  const otherTeammates = TEAM_MEMBERS.filter((m) => m.id !== currentMember.id);

  const handleSendTeamReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !replyDraft.trim()) return;
    onTeamReply(activeThread.id, currentMember.id, replyDraft.trim());
    setReplyDraft('');
  };

  const handlePassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread) return;
    onPassThread(activeThread.id, currentMember.id, passTarget, handoffNote.trim() || undefined);
    setPassOpen(false);
    setHandoffNote('');
    setActiveThreadId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <TeamAvatar id={currentMember.id} className="w-12 h-12 shrink-0" />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#231B2E] dark:text-[#F2ECF9]">
              {currentMember.name}&apos;s private inbox
            </h1>
            <p className="text-xs text-[#5F5570] dark:text-[#B6ABC9]">
              only showing chats assigned to you + open &ldquo;whoever is free&rdquo; notes
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="px-3.5 py-2 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] text-xs font-semibold text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9] inline-flex items-center gap-1.5"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>log out ({currentMember.name})</span>
        </button>
      </div>

      {/* Tabs: My Inbox vs Unassigned */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setTab('mine');
            setPassOpen(false);
            setActiveThreadId(null);
          }}
          className={`px-4 py-2 rounded-xl border-[1.5px] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
            tab === 'mine'
              ? 'bg-[#6D1D8E] text-white border-[#6D1D8E]'
              : 'bg-white dark:bg-[#1E1A29] text-[#5F5570] dark:text-[#B6ABC9] border-[#E3DAF0] dark:border-[#352D48]'
          }`}
        >
          <Inbox className="w-4 h-4" />
          <span>my inbox ({myInboxThreads.length})</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setTab('unassigned');
            setPassOpen(false);
            setActiveThreadId(null);
          }}
          className={`px-4 py-2 rounded-xl border-[1.5px] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
            tab === 'unassigned'
              ? 'bg-[#B8A9E6] text-[#1E142B] border-[#B8A9E6]'
              : 'bg-white dark:bg-[#1E1A29] text-[#5F5570] dark:text-[#B6ABC9] border-[#E3DAF0] dark:border-[#352D48]'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>unassigned ({unassignedThreads.length})</span>
        </button>
      </div>

      {/* Split Layout: Thread List + Active Thread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 zine-card overflow-hidden divide-y divide-[#E3DAF0] dark:divide-[#352D48]">
          {visibleList.length === 0 ? (
            <div className="p-6 text-center text-sm text-[#5F5570] dark:text-[#B6ABC9]">
              {tab === 'mine'
                ? 'your inbox is clear right now. check unassigned if you want to pick one up.'
                : 'no unassigned chats waiting right now.'}
            </div>
          ) : (
            visibleList.map((th) => {
              const lastMsg = th.messages[th.messages.length - 1];
              const isActive = activeThread?.id === th.id;
              return (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => {
                    setActiveThreadId(th.id);
                    setPassOpen(false);
                  }}
                  className={`w-full p-4 text-start transition-colors space-y-1.5 ${
                    isActive
                      ? 'bg-[#EFE9FA] dark:bg-[#2D2440]'
                      : 'hover:bg-[#F2ECF9]/60 dark:hover:bg-[#272136]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#231B2E] dark:text-[#F2ECF9] truncate">
                      {th.teenName?.trim() ? (
                        <>
                          <span>{th.teenName.trim()}</span>
                          <span className="font-mono font-normal text-[#5F5570] dark:text-[#B6ABC9]">
                            {' '}· {th.backupCode}
                          </span>
                        </>
                      ) : (
                        <span className="font-mono font-bold">{th.backupCode}</span>
                      )}
                    </span>
                    <span className="text-[#5F5570] dark:text-[#B6ABC9] tabular-nums">
                      {formatRelativeTime(th.updatedAt)}
                    </span>
                  </div>
                  <p className="text-xs text-[#5F5570] dark:text-[#DFD7EC] line-clamp-2">
                    {lastMsg ? lastMsg.text : 'new thread started'}
                  </p>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-8 zine-card overflow-hidden">
          {!activeThread ? (
            <div className="p-10 text-center text-sm text-[#5F5570] dark:text-[#B6ABC9]">
              select a chat on the left to read and reply.
            </div>
          ) : (
            <div className="flex flex-col">
              <div className="p-4 sm:p-5 border-b-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#F2ECF9]/70 dark:bg-[#272136]/70 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-[#231B2E] dark:text-[#F2ECF9]">
                    {activeThread.teenName?.trim() ? `${activeThread.teenName.trim()} · ` : 'chat '}
                    <span className="font-mono">{activeThread.backupCode}</span>
                  </div>
                  <div className="text-xs text-[#5F5570] dark:text-[#B6ABC9]">
                    {activeThread.assignedTo === 'unassigned'
                      ? 'waiting in shared queue'
                      : `assigned to ${currentMember.name}`}
                  </div>
                </div>

                {tab === 'unassigned' ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClaimThread(activeThread.id, currentMember.id);
                      setTab('mine');
                      setActiveThreadId(activeThread.id);
                    }}
                    className="px-4 py-2 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>claim this chat</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setPassTarget(otherTeammates[0]?.id || 'dwisha');
                      setPassOpen((v) => !v);
                    }}
                    className="px-3.5 py-2 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs font-semibold text-[#231B2E] dark:text-[#F2ECF9] inline-flex items-center gap-1.5 hover:border-[#9B7EDB]"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5 text-[#6D1D8E] dark:text-[#B8A9E6]" />
                    <span>pass chat to another teammate</span>
                  </button>
                )}
              </div>

              {activeThread.handoffNote && (
                <div className="mx-4 mt-4 p-3.5 rounded-xl border-[1.5px] border-[#9B7EDB] bg-[#EFE9FA] dark:bg-[#2D2440] text-xs space-y-1">
                  <div className="font-bold text-[#231B2E] dark:text-[#F2ECF9]">
                    private hand-off note from{' '}
                    {TEAM_MEMBERS.find((m) => m.id === activeThread.handoffFrom)?.name || 'teammate'}{' '}
                    (teen does not see this):
                  </div>
                  <p className="text-[#5F5570] dark:text-[#DFD7EC]">{activeThread.handoffNote}</p>
                </div>
              )}

              {passOpen && tab === 'mine' && (
                <form
                  onSubmit={handlePassSubmit}
                  className="mx-4 mt-4 p-4 rounded-2xl border-[1.5px] border-[#9B7EDB] bg-[#FAF7FC] dark:bg-[#15121D] space-y-3"
                >
                  <div className="text-xs font-bold text-[#231B2E] dark:text-[#F2ECF9]">
                    pass this chat to someone else on the team
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={passTarget}
                      onChange={(e) => setPassTarget(e.target.value as TeamMemberId)}
                      className="px-3 py-2 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs font-semibold text-[#231B2E] dark:text-[#F2ECF9]"
                    >
                      {otherTeammates.map((tm) => (
                        <option key={tm.id} value={tm.id}>
                          {tm.name} ({tm.age} · {tm.status === 'tonight' ? 'checking tonight' : 'exams'})
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={handoffNote}
                      onChange={(e) => setHandoffNote(e.target.value)}
                      placeholder="optional private hand-off note..."
                      className="px-3 py-2 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs text-[#231B2E] dark:text-[#F2ECF9]"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setPassOpen(false)}
                      className="px-3 py-1.5 text-xs font-medium text-[#5F5570] dark:text-[#B6ABC9]"
                    >
                      cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3.5 py-1.5 rounded-xl bg-[#6D1D8E] text-white text-xs font-bold"
                    >
                      transfer chat
                    </button>
                  </div>
                </form>
              )}

              <div className="p-4 sm:p-5 space-y-3.5 max-h-[380px] overflow-y-auto">
                {activeThread.messages.map((msg) => {
                  const isTeam = msg.sender === 'team';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isTeam ? 'items-end' : 'items-start'}`}
                    >
                      <span className="text-[11px] font-semibold text-[#5F5570] dark:text-[#B6ABC9] mb-1 px-1">
                        {isTeam
                          ? `${msg.senderName || currentMember.name} (team)`
                          : activeThread.teenName?.trim() || 'teen (anonymous)'}
                      </span>
                      <div
                        className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                          isTeam
                            ? 'bg-[#6D1D8E] text-white font-medium'
                            : 'bg-[#F2ECF9] dark:bg-[#272136] text-[#231B2E] dark:text-[#F2ECF9] border border-[#E3DAF0] dark:border-[#352D48]'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[11px] text-[#5F5570] dark:text-[#B6ABC9] mt-1 px-1 tabular-nums">
                        {formatRelativeTime(msg.timestamp)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {tab === 'mine' && (
                <form
                  onSubmit={handleSendTeamReply}
                  className="p-4 border-t-[1.5px] border-[#E3DAF0] dark:border-[#352D48] flex items-end gap-2.5"
                >
                  <textarea
                    rows={2}
                    value={replyDraft}
                    onChange={(e) => setReplyDraft(e.target.value)}
                    placeholder={`reply as ${currentMember.name}...`}
                    className="flex-1 resize-none px-3.5 py-2 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#FAF7FC] dark:bg-[#15121D] text-sm text-[#231B2E] dark:text-[#F2ECF9] focus:outline-none focus:border-[#7C4DBA]"
                  />
                  <button
                    type="submit"
                    disabled={!replyDraft.trim()}
                    className="h-10 px-4 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 transition-colors shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>send</span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
