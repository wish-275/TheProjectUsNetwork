import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { BackupCodeModal } from './components/BackupCodeModal';
import { ChatThreadPage } from './components/ChatThreadPage';
import { CommunityRoomsPage } from './components/CommunityRoomsPage';
import { CrisisFooter } from './components/CrisisFooter';
import { DoodleWallPage } from './components/DoodleWallPage';
import { GetInvolvedPage } from './components/GetInvolvedPage';
import { HomePage } from './components/HomePage';
import { MobileBottomBar } from './components/MobileBottomBar';
import { TeamPickerPage } from './components/TeamPickerPage';
import { TeamPortalPage } from './components/TeamPortalPage';
import { TopBar } from './components/TopBar';
import { TEAM_MEMBERS } from './data/seedData';
import { TRANSLATIONS } from './data/translations';
import {
  AppRoute,
  CommunityPost,
  DoodleItem,
  Language,
  PrivateThread,
  ReactionKey,
  RoomTopic,
  TeamMemberId,
  VibeSettings,
  VolunteerDraft,
} from './types';
import {
  generateBackupCode,
  loadDoodles,
  loadFlaggedPostIds,
  loadHiddenPostIds,
  loadLanguage,
  loadMyDoodleHearts,
  loadMyReactions,
  loadMyThreadId,
  loadPosts,
  loadTeamAuth,
  loadThreads,
  loadVibeSettings,
  randomHandle,
  saveDoodles,
  saveFlaggedPostIds,
  saveHiddenPostIds,
  saveLanguage,
  saveMyDoodleHearts,
  saveMyReactions,
  saveMyThreadId,
  savePosts,
  saveTeamAuth,
  saveThreads,
  saveVibeSettings,
} from './utils/storage';

function parsePathToRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/team') return { page: 'team' };
  if (clean === '/talk') return { page: 'talk' };
  if (clean === '/rooms') return { page: 'rooms', topic: 'school' };
  if (clean === '/wall') return { page: 'wall' };
  if (clean === '/about') return { page: 'about' };
  if (clean === '/get-involved') return { page: 'involved' };
  if (clean.startsWith('/chat/')) {
    const id = clean.slice('/chat/'.length);
    if (id) return { page: 'chat', threadId: id };
  }
  return { page: 'home' };
}

function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'talk':
      return '/talk';
    case 'chat':
      return `/chat/${route.threadId}`;
    case 'rooms':
      return '/rooms';
    case 'wall':
      return '/wall';
    case 'about':
      return '/about';
    case 'involved':
      return '/get-involved';
    case 'team':
      return '/team';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parsePathToRoute(window.location.pathname)
  );
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [vibe, setVibe] = useState<VibeSettings>(() => loadVibeSettings());
  const [threads, setThreads] = useState<PrivateThread[]>(() => loadThreads());
  const [posts, setPosts] = useState<CommunityPost[]>(() => loadPosts());
  const [myThreadId, setMyThreadId] = useState<string | null>(() => loadMyThreadId());
  const [myReactions, setMyReactions] = useState<Record<string, ReactionKey[]>>(() =>
    loadMyReactions()
  );
  const [loggedInMemberId, setLoggedInMemberId] = useState<TeamMemberId | null>(() =>
    loadTeamAuth()
  );
  const [activeRoomTopic, setActiveRoomTopic] = useState<RoomTopic>('school');
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const [hiddenPostIds, setHiddenPostIds] = useState<string[]>(() => loadHiddenPostIds());
  const [flaggedPostIds, setFlaggedPostIds] = useState<string[]>(() => loadFlaggedPostIds());
  const [doodles, setDoodles] = useState<DoodleItem[]>(() => loadDoodles());
  const [myDoodleHearts, setMyDoodleHearts] = useState<string[]>(() =>
    loadMyDoodleHearts()
  );

  // Double-Escape quick exit detection
  const lastEscRef = useRef<number>(0);
  const [escPromptActive, setEscPromptActive] = useState(false);

  const handleQuickExit = useCallback(() => {
    window.location.replace('https://google.com');
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const now = Date.now();
        if (now - lastEscRef.current < 1400) {
          handleQuickExit();
        } else {
          lastEscRef.current = now;
          setEscPromptActive(true);
          window.setTimeout(() => setEscPromptActive(false), 1400);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleQuickExit]);

  // Sync URL history back/forward
  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePathToRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    const targetPath = routeToPath(next);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Apply theme, dyslexia-font, data-saver, and RTL direction on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (vibe.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    if (vibe.dyslexiaFont) {
      root.classList.add('dyslexia-font');
    } else {
      root.classList.remove('dyslexia-font');
    }
    if (vibe.dataSaver) {
      root.classList.add('data-saver');
    } else {
      root.classList.remove('data-saver');
    }
    saveVibeSettings(vibe);
  }, [vibe]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    saveLanguage(lang);
  }, [lang]);

  const t = TRANSLATIONS[lang];

  const activeUserThread = useMemo(
    () => (myThreadId ? threads.find((th) => th.id === myThreadId) || null : null),
    [threads, myThreadId]
  );

  // Start or resume a 1-on-1 chat
  const handleSelectTeamTarget = (target: TeamMemberId | 'unassigned') => {
    if (activeUserThread && activeUserThread.assignedTo === target) {
      navigate({ page: 'chat', threadId: activeUserThread.id });
      return;
    }

    const newThread: PrivateThread = {
      id: `thread-${Date.now()}`,
      backupCode: generateBackupCode(threads.map((th) => th.backupCode)),
      assignedTo: target,
      requestedMode: target === 'unassigned' ? 'whoever' : 'direct',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: [],
    };
    const nextThreads = [newThread, ...threads];
    setThreads(nextThreads);
    saveThreads(nextThreads);
    setMyThreadId(newThread.id);
    saveMyThreadId(newThread.id);
    navigate({ page: 'chat', threadId: newThread.id });
  };

  // Open thread via backup code
  const handleOpenByBackupCode = (code: string): boolean => {
    const match = threads.find((th) => th.backupCode.toLowerCase() === code);
    if (!match) return false;
    setMyThreadId(match.id);
    saveMyThreadId(match.id);
    navigate({ page: 'chat', threadId: match.id });
    return true;
  };

  // Teen sends message in private chat
  const handleSendUserMessage = (threadId: string, text: string) => {
    const nextThreads = threads.map((th) => {
      if (th.id !== threadId) return th;
      return {
        ...th,
        updatedAt: Date.now(),
        messages: [
          ...th.messages,
          {
            id: `msg-${Date.now()}`,
            sender: 'user' as const,
            text,
            timestamp: Date.now(),
          },
        ],
      };
    });
    setThreads(nextThreads);
    saveThreads(nextThreads);
    setMyThreadId(threadId);
    saveMyThreadId(threadId);
  };

  const handleUpdateTeenName = (threadId: string, name: string) => {
    const cleaned = name.trimStart();
    const nextThreads = threads.map((th) =>
      th.id === threadId ? { ...th, teenName: cleaned || undefined } : th
    );
    setThreads(nextThreads);
    saveThreads(nextThreads);
  };

  // Community post creation
  const handleCreatePost = (
    topic: RoomTopic,
    handle: string,
    text: string,
    isHeavy: boolean
  ) => {
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      topic,
      handle,
      text,
      isHeavy,
      createdAt: Date.now(),
      reactions: { feelThis: 0, sendingHugs: 0, youGotThis: 0 },
      replies: [],
    };
    const next = [newPost, ...posts];
    setPosts(next);
    savePosts(next);
  };

  const handleToggleReaction = (postId: string, reaction: ReactionKey) => {
    const current = myReactions[postId] || [];
    const already = current.includes(reaction);
    const updatedForPost = already
      ? current.filter((r) => r !== reaction)
      : [...current, reaction];

    const nextMap = { ...myReactions, [postId]: updatedForPost };
    setMyReactions(nextMap);
    saveMyReactions(nextMap);

    const nextPosts = posts.map((p) => {
      if (p.id !== postId) return p;
      return {
        ...p,
        reactions: {
          ...p.reactions,
          [reaction]: Math.max(0, p.reactions[reaction] + (already ? -1 : 1)),
        },
      };
    });
    setPosts(nextPosts);
    savePosts(nextPosts);
  };

  const handleAddReply = (postId: string, handle: string, text: string) => {
    const nextPosts = posts.map((p) => {
      if (p.id !== postId) return p;
      return {
        ...p,
        replies: [
          ...p.replies,
          {
            id: `rep-${Date.now()}`,
            handle,
            text,
            createdAt: Date.now(),
          },
        ],
      };
    });
    setPosts(nextPosts);
    savePosts(nextPosts);
  };

  const handleHidePost = (postId: string) => {
    if (hiddenPostIds.includes(postId)) return;
    const next = [...hiddenPostIds, postId];
    setHiddenPostIds(next);
    saveHiddenPostIds(next);
  };

  const handleUnhidePost = (postId: string) => {
    const next = hiddenPostIds.filter((id) => id !== postId);
    setHiddenPostIds(next);
    saveHiddenPostIds(next);
  };

  const handleFlagPost = (postId: string) => {
    if (flaggedPostIds.includes(postId)) return;
    const next = [...flaggedPostIds, postId];
    setFlaggedPostIds(next);
    saveFlaggedPostIds(next);
  };

  const handleSubmitDoodle = (
    imageDataUrl: string,
    caption: string,
    surface: 'light' | 'dark'
  ) => {
    const newDoodle: DoodleItem = {
      id: `doodle-${Date.now()}`,
      imageDataUrl,
      caption: caption || undefined,
      handle: randomHandle(),
      surface,
      createdAt: Date.now(),
      hearts: 0,
    };
    const next = [newDoodle, ...doodles];
    setDoodles(next);
    saveDoodles(next);
  };

  const handleToggleDoodleHeart = (doodleId: string) => {
    const already = myDoodleHearts.includes(doodleId);
    const nextHearts = already
      ? myDoodleHearts.filter((id) => id !== doodleId)
      : [...myDoodleHearts, doodleId];
    setMyDoodleHearts(nextHearts);
    saveMyDoodleHearts(nextHearts);

    const nextDoodles = doodles.map((d) =>
      d.id === doodleId
        ? { ...d, hearts: Math.max(0, d.hearts + (already ? -1 : 1)) }
        : d
    );
    setDoodles(nextDoodles);
    saveDoodles(nextDoodles);
  };

  const handleSubmitVolunteer = (draft: VolunteerDraft, roleTitle: string) => {
    const nick = draft.nickname.trim();
    const lines = [
      `volunteer signup — ${roleTitle}`,
      nick ? `name / nickname: ${nick}` : 'name / nickname: (not given)',
      `contact: ${draft.contact.trim()}`,
      draft.note.trim() ? `\nnotes:\n${draft.note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const newThread: PrivateThread = {
      id: `vol-${Date.now()}`,
      backupCode: generateBackupCode(threads.map((th) => th.backupCode)),
      teenName: nick ? `volunteer · ${nick}` : 'volunteer signup',
      assignedTo: 'joshita',
      requestedMode: 'direct',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: [
        {
          id: `vmsg-${Date.now()}`,
          sender: 'user',
          text: lines,
          timestamp: Date.now(),
        },
      ],
    };
    const nextThreads = [newThread, ...threads];
    setThreads(nextThreads);
    saveThreads(nextThreads);
  };

  // Team portal actions
  const handleTeamLogin = (memberId: TeamMemberId, keepLoggedIn: boolean) => {
    setLoggedInMemberId(memberId);
    saveTeamAuth(memberId, keepLoggedIn);
  };

  const handleTeamLogout = () => {
    setLoggedInMemberId(null);
    saveTeamAuth(null, false);
  };

  const handleTeamReply = (threadId: string, memberId: TeamMemberId, text: string) => {
    const member = TEAM_MEMBERS.find((m) => m.id === memberId);
    const nextThreads = threads.map((th) => {
      if (th.id !== threadId) return th;
      return {
        ...th,
        updatedAt: Date.now(),
        messages: [
          ...th.messages,
          {
            id: `tmsg-${Date.now()}`,
            sender: 'team' as const,
            senderId: memberId,
            senderName: member?.name || 'Team',
            text,
            timestamp: Date.now(),
          },
        ],
      };
    });
    setThreads(nextThreads);
    saveThreads(nextThreads);
  };

  const handleClaimThread = (threadId: string, memberId: TeamMemberId) => {
    const nextThreads = threads.map((th) =>
      th.id === threadId ? { ...th, assignedTo: memberId, updatedAt: Date.now() } : th
    );
    setThreads(nextThreads);
    saveThreads(nextThreads);
  };

  const handlePassThread = (
    threadId: string,
    fromId: TeamMemberId,
    toId: TeamMemberId,
    note?: string
  ) => {
    const nextThreads = threads.map((th) =>
      th.id === threadId
        ? {
            ...th,
            assignedTo: toId,
            handoffFrom: fromId,
            handoffNote: note,
            updatedAt: Date.now(),
          }
        : th
    );
    setThreads(nextThreads);
    saveThreads(nextThreads);
  };

  const currentChatThread =
    route.page === 'chat'
      ? threads.find((th) => th.id === route.threadId) || null
      : null;

  return (
    <div className="min-h-screen flex flex-col paper-grain pb-16 lg:pb-0">
      <TopBar
        route={route}
        onNavigate={navigate}
        t={t}
        onQuickExit={handleQuickExit}
        escPromptActive={escPromptActive}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-10">
        {route.page === 'home' && (
          <HomePage
            t={t}
            activeThread={activeUserThread}
            onNavigate={navigate}
            onSubmitDoodle={handleSubmitDoodle}
            dataSaver={vibe.dataSaver}
            isDark={vibe.theme === 'dark'}
          />
        )}

        {route.page === 'talk' && (
          <TeamPickerPage
            t={t}
            onSelectTarget={handleSelectTeamTarget}
            onOpenBackupModal={() => setBackupModalOpen(true)}
            onBack={() => navigate({ page: 'home' })}
          />
        )}

        {route.page === 'chat' && currentChatThread && (
          <ChatThreadPage
            thread={currentChatThread}
            t={t}
            isDark={vibe.theme === 'dark'}
            onSendMessage={handleSendUserMessage}
            onUpdateTeenName={handleUpdateTeenName}
            onBack={() => navigate({ page: 'talk' })}
          />
        )}

        {route.page === 'chat' && !currentChatThread && (
          <div className="zine-card p-8 text-center space-y-4">
            <p className="text-sm text-[#5F5570] dark:text-[#B6ABC9]">
              we couldn&apos;t find that chat on this device.
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'talk' })}
              className="px-4 py-2 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-sm font-bold transition-colors"
            >
              pick someone to talk to
            </button>
          </div>
        )}

        {route.page === 'rooms' && (
          <CommunityRoomsPage
            posts={posts}
            hiddenPostIds={hiddenPostIds}
            flaggedPostIds={flaggedPostIds}
            activeTopic={activeRoomTopic}
            onChangeTopic={setActiveRoomTopic}
            onCreatePost={handleCreatePost}
            onToggleReaction={handleToggleReaction}
            onAddReply={handleAddReply}
            onHidePost={handleHidePost}
            onUnhidePost={handleUnhidePost}
            onFlagPost={handleFlagPost}
            myReactions={myReactions}
            t={t}
            onBack={() => navigate({ page: 'home' })}
          />
        )}

        {route.page === 'wall' && (
          <DoodleWallPage
            doodles={doodles}
            myHearts={myDoodleHearts}
            dataSaver={vibe.dataSaver}
            isDark={vibe.theme === 'dark'}
            t={t}
            onSubmitDoodle={handleSubmitDoodle}
            onToggleHeart={handleToggleDoodleHeart}
            onBack={() => navigate({ page: 'home' })}
          />
        )}

        {route.page === 'about' && (
          <AboutPage
            t={t}
            onBack={() => navigate({ page: 'home' })}
            onTalk={() => navigate({ page: 'talk' })}
          />
        )}

        {route.page === 'involved' && (
          <GetInvolvedPage
            t={t}
            onBack={() => navigate({ page: 'home' })}
            onSubmitVolunteer={handleSubmitVolunteer}
          />
        )}

        {route.page === 'team' && (
          <TeamPortalPage
            threads={threads}
            loggedInMemberId={loggedInMemberId}
            onLogin={handleTeamLogin}
            onLogout={handleTeamLogout}
            onTeamReply={handleTeamReply}
            onClaimThread={handleClaimThread}
            onPassThread={handlePassThread}
            onBackHome={() => navigate({ page: 'home' })}
          />
        )}
      </main>

      <CrisisFooter
        t={t}
        route={route}
        onNavigate={navigate}
        lang={lang}
        onChangeLang={setLang}
        vibe={vibe}
        onUpdateVibe={setVibe}
      />

      <MobileBottomBar route={route} onNavigate={navigate} t={t} />

      <BackupCodeModal
        open={backupModalOpen}
        onClose={() => setBackupModalOpen(false)}
        onSubmitCode={handleOpenByBackupCode}
        t={t}
      />
    </div>
  );
}
