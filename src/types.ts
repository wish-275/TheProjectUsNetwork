export type Language = 'en' | 'hi' | 'gu' | 'ar';

export type TeamMemberId = 'kaawya' | 'dwisha' | 'joshita' | 'teesha';

export type RoomTopic =
  | 'school'
  | 'identity'
  | 'family'
  | 'hobbies'
  | 'friendships';

export type ReactionKey = 'feelThis' | 'sendingHugs' | 'youGotThis';

export interface TeamMember {
  id: TeamMemberId;
  name: string;
  age: number;
  pronouns?: string;
  role: string;
  pin: string;
  bio: string;
  topics: string[];
  status: 'tonight' | 'exams';
  accent: 'sage' | 'lavender' | 'clay';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'team';
  senderId?: TeamMemberId;
  senderName?: string;
  text: string;
  timestamp: number;
}

export interface PrivateThread {
  id: string;
  backupCode: string;
  teenName?: string;
  assignedTo: TeamMemberId | 'unassigned';
  requestedMode: 'direct' | 'whoever';
  handoffNote?: string;
  handoffFrom?: TeamMemberId;
  createdAt: number;
  updatedAt: number;
  messages: ChatMessage[];
}

export interface CommunityReply {
  id: string;
  handle: string;
  text: string;
  createdAt: number;
}

export interface CommunityPost {
  id: string;
  topic: RoomTopic;
  handle: string;
  text: string;
  isHeavy: boolean;
  createdAt: number;
  reactions: Record<ReactionKey, number>;
  replies: CommunityReply[];
}

export interface VibeSettings {
  theme: 'dark' | 'light';
  dyslexiaFont: boolean;
  dataSaver: boolean;
}

export type VolunteerRole = 'listener' | 'moderator' | 'social' | 'translator';

export type HelpCategory =
  | 'School ambassador'
  | 'Art & writing'
  | 'Insta & socials'
  | 'Something else';

export interface VolunteerDraft {
  nickname: string;
  contact: string;
  role: VolunteerRole;
  helpWith: HelpCategory;
  note: string;
  savedAt?: number;
}

export interface FounderMessage {
  id: string;
  text: string;
  createdAt: number;
}

export interface DoodleItem {
  id: string;
  imageDataUrl: string;
  caption?: string;
  handle: string;
  surface: 'light' | 'dark';
  createdAt: number;
  hearts: number;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'talk' }
  | { page: 'chat'; threadId: string }
  | { page: 'rooms'; topic?: RoomTopic }
  | { page: 'wall' }
  | { page: 'about' }
  | { page: 'involved' }
  | { page: 'team' };
