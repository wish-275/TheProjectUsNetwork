import {
  CommunityPost,
  DoodleItem,
  FounderMessage,
  Language,
  PrivateThread,
  ReactionKey,
  TeamMemberId,
  VibeSettings,
  VolunteerDraft,
} from '../types';
import { HANDLES, SEED_DOODLES, SEED_POSTS, SEED_THREADS, TEAM_MEMBERS } from '../data/seedData';

const KEYS = {
  THREADS: 'pun_threads_v1',
  POSTS: 'pun_posts_v1',
  MY_THREAD_ID: 'pun_my_thread_id_v1',
  VIBE: 'pun_vibe_v2',
  LANG: 'pun_lang_v1',
  MY_REACTIONS: 'pun_my_reactions_v1',
  TEAM_AUTH: 'pun_team_auth_v1',
  HIDDEN_POSTS: 'pun_hidden_posts_v1',
  FLAGGED_POSTS: 'pun_flagged_posts_v1',
  VOLUNTEER_DRAFT: 'pun_volunteer_draft_v2',
  FOUNDER_MESSAGES: 'pun_founder_messages_v1',
  DOODLES: 'pun_doodle_wall_v1',
  MY_DOODLE_HEARTS: 'pun_my_doodle_hearts_v1',
};

const BACKUP_WORDS = [
  'cloud',
  'rain',
  'moss',
  'tape',
  'star',
  'tea',
  'leaf',
  'pine',
  'moon',
  'fern',
  'warm',
  'dusk',
];

export function generateBackupCode(existingCodes: string[]): string {
  for (let i = 0; i < 30; i++) {
    const word = BACKUP_WORDS[Math.floor(Math.random() * BACKUP_WORDS.length)];
    const digits = Math.floor(100 + Math.random() * 900);
    const code = `${word}-${digits}`;
    if (!existingCodes.includes(code)) return code;
  }
  return `note-${Math.floor(100 + Math.random() * 900)}`;
}

export function randomHandle(exclude?: string): string {
  const pool = HANDLES.filter((h) => h !== exclude);
  return pool[Math.floor(Math.random() * pool.length)] || 'quiet-corner';
}

function normalizeTeamId(id: string): TeamMemberId | null {
  if (id === 'kaawya' || id === 'dwisha' || id === 'joshita' || id === 'teesha') return id;
  if (id === 'maya') return 'kaawya';
  if (id === 'leo') return 'dwisha';
  if (id === 'priya') return 'joshita';
  if (id === 'alex') return 'teesha';
  return null;
}

const LEGACY_NAME_MAP: Record<string, string> = {
  Maya: 'Kaawya',
  Leo: 'Dwisha',
  Priya: 'Joshita',
  Alex: 'Teesha',
};

function normalizeTeamName(senderId: TeamMemberId | undefined, senderName: string | undefined): string | undefined {
  if (senderId) {
    const member = TEAM_MEMBERS.find((m) => m.id === senderId);
    if (member) return member.name;
  }
  if (senderName && LEGACY_NAME_MAP[senderName]) {
    return LEGACY_NAME_MAP[senderName];
  }
  return senderName;
}

export function loadThreads(): PrivateThread[] {
  try {
    const raw = localStorage.getItem(KEYS.THREADS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((th: PrivateThread) => ({
          ...th,
          assignedTo:
            th.assignedTo === 'unassigned'
              ? 'unassigned'
              : normalizeTeamId(th.assignedTo) || 'unassigned',
          handoffFrom: th.handoffFrom ? normalizeTeamId(th.handoffFrom) || undefined : undefined,
          messages: Array.isArray(th.messages)
            ? th.messages.map((msg) => {
                const nextSenderId = msg.senderId
                  ? normalizeTeamId(msg.senderId) || undefined
                  : undefined;
                return {
                  ...msg,
                  senderId: nextSenderId,
                  senderName:
                    msg.sender === 'team'
                      ? normalizeTeamName(nextSenderId, msg.senderName)
                      : msg.senderName,
                };
              })
            : [],
        }));
      }
    }
  } catch {
    // fall back to seed
  }
  localStorage.setItem(KEYS.THREADS, JSON.stringify(SEED_THREADS));
  return SEED_THREADS;
}

export function saveThreads(threads: PrivateThread[]): void {
  try {
    localStorage.setItem(KEYS.THREADS, JSON.stringify(threads));
  } catch {
    // ignore storage quota errors
  }
}

export function loadPosts(): CommunityPost[] {
  try {
    const raw = localStorage.getItem(KEYS.POSTS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // fall back to seed
  }
  localStorage.setItem(KEYS.POSTS, JSON.stringify(SEED_POSTS));
  return SEED_POSTS;
}

export function savePosts(posts: CommunityPost[]): void {
  try {
    localStorage.setItem(KEYS.POSTS, JSON.stringify(posts));
  } catch {
    // ignore
  }
}

export function loadMyThreadId(): string | null {
  try {
    return localStorage.getItem(KEYS.MY_THREAD_ID);
  } catch {
    return null;
  }
}

export function saveMyThreadId(id: string | null): void {
  try {
    if (id) {
      localStorage.setItem(KEYS.MY_THREAD_ID, id);
    } else {
      localStorage.removeItem(KEYS.MY_THREAD_ID);
    }
  } catch {
    // ignore
  }
}

export function loadVibeSettings(): VibeSettings {
  try {
    const raw = localStorage.getItem(KEYS.VIBE);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        dyslexiaFont: Boolean(parsed.dyslexiaFont),
        dataSaver: Boolean(parsed.dataSaver),
      };
    }
  } catch {
    // ignore
  }
  return { theme: 'light', dyslexiaFont: false, dataSaver: false };
}

export function saveVibeSettings(vibe: VibeSettings): void {
  try {
    localStorage.setItem(KEYS.VIBE, JSON.stringify(vibe));
  } catch {
    // ignore
  }
}

export function loadLanguage(): Language {
  try {
    const val = localStorage.getItem(KEYS.LANG);
    if (val === 'en' || val === 'hi' || val === 'gu' || val === 'ar') return val;
  } catch {
    // ignore
  }
  return 'en';
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(KEYS.LANG, lang);
  } catch {
    // ignore
  }
}

export function loadMyReactions(): Record<string, ReactionKey[]> {
  try {
    const raw = localStorage.getItem(KEYS.MY_REACTIONS);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {};
}

export function saveMyReactions(map: Record<string, ReactionKey[]>): void {
  try {
    localStorage.setItem(KEYS.MY_REACTIONS, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function loadTeamAuth(): TeamMemberId | null {
  try {
    const local = localStorage.getItem(KEYS.TEAM_AUTH);
    if (local) {
      const normalized = normalizeTeamId(local);
      if (normalized) return normalized;
    }
    const sess = sessionStorage.getItem(KEYS.TEAM_AUTH);
    if (sess) {
      const normalized = normalizeTeamId(sess);
      if (normalized) return normalized;
    }
  } catch {
    // ignore
  }
  return null;
}

export function saveTeamAuth(memberId: TeamMemberId | null, keepLoggedIn: boolean): void {
  try {
    localStorage.removeItem(KEYS.TEAM_AUTH);
    sessionStorage.removeItem(KEYS.TEAM_AUTH);
    if (!memberId) return;
    if (keepLoggedIn) {
      localStorage.setItem(KEYS.TEAM_AUTH, memberId);
    } else {
      sessionStorage.setItem(KEYS.TEAM_AUTH, memberId);
    }
  } catch {
    // ignore
  }
}

export function loadHiddenPostIds(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.HIDDEN_POSTS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveHiddenPostIds(ids: string[]): void {
  try {
    localStorage.setItem(KEYS.HIDDEN_POSTS, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function loadFlaggedPostIds(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.FLAGGED_POSTS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveFlaggedPostIds(ids: string[]): void {
  try {
    localStorage.setItem(KEYS.FLAGGED_POSTS, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

const DEFAULT_VOLUNTEER_DRAFT: VolunteerDraft = {
  nickname: '',
  contact: '',
  role: 'listener',
  helpWith: 'School ambassador',
  note: '',
};

export function loadVolunteerDraft(): VolunteerDraft {
  try {
    const raw = localStorage.getItem(KEYS.VOLUNTEER_DRAFT);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        nickname: typeof parsed.nickname === 'string' ? parsed.nickname : '',
        contact: typeof parsed.contact === 'string' ? parsed.contact : '',
        role:
          parsed.role === 'listener' ||
          parsed.role === 'moderator' ||
          parsed.role === 'social' ||
          parsed.role === 'translator'
            ? parsed.role
            : 'listener',
        helpWith:
          parsed.helpWith === 'School ambassador' ||
          parsed.helpWith === 'Art & writing' ||
          parsed.helpWith === 'Insta & socials' ||
          parsed.helpWith === 'Something else'
            ? parsed.helpWith
            : 'School ambassador',
        note: typeof parsed.note === 'string' ? parsed.note : '',
        savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : undefined,
      };
    }
  } catch {
    // ignore
  }
  return DEFAULT_VOLUNTEER_DRAFT;
}

export function saveVolunteerDraft(draft: VolunteerDraft): void {
  try {
    localStorage.setItem(KEYS.VOLUNTEER_DRAFT, JSON.stringify(draft));
  } catch {
    // ignore
  }
}

export function loadFounderMessages(): FounderMessage[] {
  try {
    const raw = localStorage.getItem(KEYS.FOUNDER_MESSAGES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveFounderMessages(msgs: FounderMessage[]): void {
  try {
    localStorage.setItem(KEYS.FOUNDER_MESSAGES, JSON.stringify(msgs));
  } catch {
    // ignore
  }
}

export function loadDoodles(): DoodleItem[] {
  try {
    const raw = localStorage.getItem(KEYS.DOODLES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // fall back to seed
  }
  try {
    localStorage.setItem(KEYS.DOODLES, JSON.stringify(SEED_DOODLES));
  } catch {
    // ignore
  }
  return SEED_DOODLES;
}

export function saveDoodles(doodles: DoodleItem[]): void {
  try {
    localStorage.setItem(KEYS.DOODLES, JSON.stringify(doodles));
  } catch {
    // ignore
  }
}

export function loadMyDoodleHearts(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.MY_DOODLE_HEARTS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveMyDoodleHearts(ids: string[]): void {
  try {
    localStorage.setItem(KEYS.MY_DOODLE_HEARTS, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function downloadBackupCodeCard(backupCode: string, teammateLabel: string, isDark: boolean): void {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Card background
  ctx.fillStyle = isDark ? '#15121D' : '#FAF7FC';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Inner index card
  const x = 44;
  const y = 44;
  const w = canvas.width - 88;
  const h = canvas.height - 88;
  const r = 28;

  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = isDark ? '#1E1A29' : '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = isDark ? '#352D48' : '#E3DAF0';
  ctx.stroke();

  // Subtle decorative purple/lavender dots in corner
  const dots = ['#B8A9E6', '#9B7EDB', '#6D1D8E'];
  dots.forEach((color, idx) => {
    ctx.beginPath();
    ctx.arc(x + 48 + idx * 24, y + 48, 7, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });

  // Brand title
  ctx.fillStyle = isDark ? '#B6ABC9' : '#5F5570';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('The Project Us Network — saved chat code', x + 44, y + 108);

  // Code box
  ctx.beginPath();
  ctx.roundRect(x + 44, y + 148, w - 88, 150, 20);
  ctx.fillStyle = isDark ? '#272136' : '#F2ECF9';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = isDark ? '#43385C' : '#D4C6EA';
  ctx.stroke();

  ctx.fillStyle = isDark ? '#F2ECF9' : '#231B2E';
  ctx.font = '700 68px "Plus Jakarta Sans", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(backupCode, canvas.width / 2, y + 245);

  ctx.textAlign = 'left';
  ctx.fillStyle = isDark ? '#B6ABC9' : '#5F5570';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`chatting with: ${teammateLabel}`, x + 44, y + 346);
  ctx.fillText('tap "talk 1-on-1" then "open with backup code" to jump back in.', x + 44, y + 384);
  ctx.fillText('keep this somewhere private.', x + 44, y + 418);

  const link = document.createElement('a');
  link.download = `project-us-${backupCode}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function formatRelativeTime(timestamp: number): string {
  const diffSec = Math.max(1, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return 'just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d ago`;
}
