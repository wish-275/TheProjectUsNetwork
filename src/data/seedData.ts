import { CommunityPost, DoodleItem, PrivateThread, TeamMember } from '../types';

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'kaawya',
    name: 'Kaawya',
    age: 17,
    role: 'co-founder · execution director',
    pin: '1111',
    bio: "you can talk to me about feeling left out or judged, being introverted and trying to find your people, study stress, or just wanting a quiet, friendly chat where you don't have to pretend everything's fine.",
    topics: ['feeling left out', 'study stress', 'finding your people'],
    status: 'tonight',
    accent: 'sage',
  },
  {
    id: 'dwisha',
    name: 'Dwisha',
    age: 14,
    pronouns: 'she/her',
    role: 'co-founder · outreach director',
    pin: '2222',
    bio: "message me anytime if school is wearing you out, you're tired from juggling everything, or you just want a chill late-night vent with someone who'll listen instead of lecturing you.",
    topics: ['school stress', 'late-night vents', 'just chatting'],
    status: 'tonight',
    accent: 'lavender',
  },
  {
    id: 'joshita',
    name: 'Joshita',
    age: 16,
    role: 'peer listener · volunteer recruiter',
    pin: '3333',
    bio: "feel free to reach out about family stuff, LGBTQ+ or figuring out who you are, big feelings you can't quite put into words yet, or honestly whatever's on your mind — i'm happy to listen about pretty much anything.",
    topics: ['family stuff', 'identity & lgbtq+', 'anything on your mind'],
    status: 'tonight',
    accent: 'sage',
  },
  {
    id: 'teesha',
    name: 'Teesha',
    age: 17,
    role: 'social media manager',
    pin: '4444',
    bio: 'reach out if you want to collaborate on graphics, outreach, or sharing ideas to help more teens find a supportive space.',
    topics: ['creative projects', 'social media', 'community'],
    status: 'exams',
    accent: 'clay',
  },
];

export const COFOUNDER_GMAILS = ['dwisha.275@gmail.com'];

export interface AboutCrewCard {
  id: 'kaawya' | 'dwisha' | 'joshita' | 'teesha';
  name: string;
  age: number;
  pronouns?: string;
  roleLabel: string;
  aboutMe: string;
  whyIDoThis: string;
}

export const ABOUT_CREW_CARDS: AboutCrewCard[] = [
  {
    id: 'kaawya',
    name: 'Kaawya',
    age: 17,
    roleLabel: 'co-founder · execution director',
    aboutMe:
      "I am Kaawya, a 17-year-old Indian. I'm into reading, writing, and studying, and I was the typical introverted nerd until I met the right place and the right people.",
    whyIDoThis:
      'With a sense of social discrimination that arose at that early age settled by people whom I cherish, I am the co-founder and execution director of Project Us Network.',
  },
  {
    id: 'dwisha',
    name: 'Dwisha',
    age: 14,
    pronouns: 'she/her',
    roleLabel: 'co-founder · outreach director',
    aboutMe:
      'usually up way too late with tea or coffee, headphones on, putting off homework. between sketching in my notebook, journaling, cozy games, reading, or getting out for sports, i get how chaotic school stress feels when everyone acts totally fine.',
    whyIDoThis:
      "i helped start this because sometimes at 1am you don't want advice or a lecture — you just want a chill place where another teen gets it and lets you breathe.",
  },
  {
    id: 'joshita',
    name: 'Joshita',
    age: 16,
    roleLabel: 'peer listener · volunteer recruiter',
    aboutMe:
      "i enjoy literature and music of any kind. good at listening about family issues, LGBTQ+, emotions, etc. — i'm pretty fine at talking through almost anything.",
    whyIDoThis:
      "everything isn't easy, not laid out on a path. i get that. and that's why we're here — to help you try navigating this world, especially since we know how it is too.",
  },
  {
    id: 'teesha',
    name: 'Teesha',
    age: 17,
    roleLabel: 'social media manager',
    aboutMe:
      'intellectually curious and creatively inclined, with a passion for graphic design, social media management, and client relations. i value empathy, active listening, and creating a space where everyone feels acknowledged and understood.',
    whyIDoThis:
      "a thought to carry: you don't need all the answers; give yourself the grace to grow at your own pace.",
  },
];

export const HANDLES = [
  '3am-thoughts',
  'lost-headphones',
  'rain-on-glass',
  'empty-hallway',
  'faded-denim',
  'paper-planes',
  'static-radio',
  'quiet-corner',
  'notebook-margins',
  'midnight-tea',
  'bus-window',
  'scuffed-vans',
  'grey-hoodie',
  'late-homework',
];

export const CRISIS_KEYWORDS = [
  'kill myself',
  'kms',
  'suicide',
  'suicidal',
  'end my life',
  'end it all',
  'want to die',
  'wanna die',
  "don't want to live",
  'dont want to live',
  'hurt myself',
  'self harm',
  'self-harm',
  'cutting myself',
  'overdose',
  'no reason to live',
];

export function containsCrisisKeyword(text: string): boolean {
  const lower = text.toLowerCase();
  return CRISIS_KEYWORDS.some((kw) => lower.includes(kw));
}

const now = Date.now();
const mins = (m: number) => now - m * 60 * 1000;
const hours = (h: number) => now - h * 60 * 60 * 1000;

export const SEED_THREADS: PrivateThread[] = [
  {
    id: 'thread-kaawya-1',
    backupCode: 'cloud-418',
    assignedTo: 'kaawya',
    requestedMode: 'direct',
    createdAt: hours(5),
    updatedAt: mins(35),
    messages: [
      {
        id: 'm1',
        sender: 'user',
        text: "hey kaawya. i bombed my chem quiz today and everyone around me acts like getting a 95 is effortless. i feel kinda stupid.",
        timestamp: hours(5),
      },
      {
        id: 'm2',
        sender: 'team',
        senderId: 'kaawya',
        senderName: 'Kaawya',
        text: "hey!! first of all you are definitely not stupid, chem is genuinely brutal. most people who act like it's effortless are secretly stressed out too, they just hide it better.",
        timestamp: hours(4),
      },
      {
        id: 'm3',
        sender: 'user',
        text: "yeah maybe. i just dread going back to fifth period tomorrow.",
        timestamp: mins(35),
      },
    ],
  },
  {
    id: 'thread-dwisha-1',
    backupCode: 'rain-209',
    assignedTo: 'dwisha',
    requestedMode: 'direct',
    createdAt: hours(12),
    updatedAt: hours(2),
    messages: [
      {
        id: 'l1',
        sender: 'user',
        text: "it's 1am and i'm still staring at notes feeling super overwhelmed about school tomorrow.",
        timestamp: hours(12),
      },
      {
        id: 'l2',
        sender: 'team',
        senderId: 'dwisha',
        senderName: 'Dwisha',
        text: "hey, grab some water or tea and take a second to breathe. you don't have to fix the whole semester tonight — what's weighing on you most?",
        timestamp: hours(2),
      },
    ],
  },
  {
    id: 'thread-teesha-1',
    backupCode: 'moss-714',
    assignedTo: 'teesha',
    requestedMode: 'direct',
    createdAt: hours(9),
    updatedAt: hours(8),
    messages: [
      {
        id: 'a1',
        sender: 'user',
        text: "saw your post online and wanted to say thanks for making a free space that doesn't feel fake.",
        timestamp: hours(9),
      },
      {
        id: 'a2',
        sender: 'team',
        senderId: 'teesha',
        senderName: 'Teesha',
        text: "thank you so much for saying that — it really means a lot to our whole crew. glad you found us.",
        timestamp: hours(8),
      },
    ],
  },
  {
    id: 'thread-joshita-1',
    backupCode: 'tape-532',
    assignedTo: 'joshita',
    requestedMode: 'direct',
    createdAt: hours(6),
    updatedAt: mins(50),
    messages: [
      {
        id: 'p1',
        sender: 'user',
        text: "family stuff has been really tense all week and i feel like i can't say anything right.",
        timestamp: hours(6),
      },
      {
        id: 'p2',
        sender: 'team',
        senderId: 'joshita',
        senderName: 'Joshita',
        text: "i get how exhausting walking on eggshells at home feels. everything isn't laid out neatly on a path, so take your time — i'm here to listen whenever you want to vent.",
        timestamp: mins(50),
      },
    ],
  },
  {
    id: 'thread-unassigned-1',
    backupCode: 'star-861',
    assignedTo: 'unassigned',
    requestedMode: 'whoever',
    createdAt: mins(42),
    updatedAt: mins(42),
    messages: [
      {
        id: 'u1',
        sender: 'user',
        text: "hi whoever picks this up — i don't really have a specific problem, i just feel super heavy tonight and didn't want to wake anyone up at home.",
        timestamp: mins(42),
      },
    ],
  },
  {
    id: 'thread-unassigned-2',
    backupCode: 'tea-304',
    assignedTo: 'unassigned',
    requestedMode: 'whoever',
    createdAt: hours(3),
    updatedAt: hours(3),
    messages: [
      {
        id: 'u2',
        sender: 'user',
        text: "switched schools mid-semester and everyone already has their friend groups locked in. how do you even start a conversation without feeling awkward?",
        timestamp: hours(3),
      },
    ],
  },
];

export const SEED_POSTS: CommunityPost[] = [
  {
    id: 'post-school-1',
    topic: 'school',
    handle: 'late-homework',
    text: "anyone else stare at a blank google doc for 45 minutes and then get mad at yourself for being tired? trying to tell myself doing half an assignment is better than zero.",
    isHeavy: false,
    createdAt: hours(3),
    reactions: { feelThis: 14, sendingHugs: 6, youGotThis: 9 },
    replies: [
      {
        id: 'r1',
        handle: 'paper-planes',
        text: 'turning in an ugly 60% draft literally saved my grade last month. half done still counts.',
        createdAt: hours(2),
      },
    ],
  },
  {
    id: 'post-school-2',
    topic: 'school',
    handle: 'bus-window',
    text: "mock exams start monday and my brain feels like tv static. just putting my phone across the room after this and going to sleep.",
    isHeavy: false,
    createdAt: hours(8),
    reactions: { feelThis: 19, sendingHugs: 8, youGotThis: 12 },
    replies: [],
  },
  {
    id: 'post-identity-1',
    topic: 'identity',
    handle: 'faded-denim',
    text: "cut my hair short yesterday for the first time and when i looked in the mirror i actually recognized myself. small win i wanted to tell someone.",
    isHeavy: false,
    createdAt: hours(4),
    reactions: { feelThis: 11, sendingHugs: 15, youGotThis: 21 },
    replies: [
      {
        id: 'r2',
        handle: 'rain-on-glass',
        text: 'that feeling is unmatched. so happy for you.',
        createdAt: hours(3),
      },
    ],
  },
  {
    id: 'post-identity-2',
    topic: 'identity',
    handle: 'quiet-corner',
    text: "heard my family making jokes about trans people at dinner tonight and just sat there staring at my plate. tired of pretending it doesn't sting when they don't know about me yet.",
    isHeavy: true,
    createdAt: hours(11),
    reactions: { feelThis: 16, sendingHugs: 24, youGotThis: 10 },
    replies: [],
  },
  {
    id: 'post-family-1',
    topic: 'family',
    handle: 'midnight-tea',
    text: "love my parents but every conversation turns into a lecture about college applications. i'm 15, i just wanted to tell them about the book i finished.",
    isHeavy: false,
    createdAt: hours(5),
    reactions: { feelThis: 22, sendingHugs: 9, youGotThis: 7 },
    replies: [],
  },
  {
    id: 'post-family-2',
    topic: 'family',
    handle: 'empty-hallway',
    text: "big shouting match downstairs again. put my headphones on and came here so i don't spiral. hope tomorrow is quieter.",
    isHeavy: true,
    createdAt: hours(14),
    reactions: { feelThis: 13, sendingHugs: 20, youGotThis: 8 },
    replies: [
      {
        id: 'r3',
        handle: 'grey-hoodie',
        text: 'putting headphones on to protect your peace is smart. glad you are here.',
        createdAt: hours(13),
      },
    ],
  },
  {
    id: 'post-hobbies-1',
    topic: 'hobbies',
    handle: 'scuffed-vans',
    text: "drop something tiny keeping you sane this week: for me it's making terrible origami frogs out of sticky notes during history.",
    isHeavy: false,
    createdAt: hours(2),
    reactions: { feelThis: 18, sendingHugs: 4, youGotThis: 11 },
    replies: [
      {
        id: 'r4',
        handle: 'static-radio',
        text: 'replaying minecraft with keepInventory on so nothing can stress me out lol.',
        createdAt: mins(45),
      },
    ],
  },
  {
    id: 'post-hobbies-2',
    topic: 'hobbies',
    handle: 'notebook-margins',
    text: "learned three chords on a borrowed acoustic guitar and my fingers hurt so bad, 10/10 distraction.",
    isHeavy: false,
    createdAt: hours(9),
    reactions: { feelThis: 8, sendingHugs: 3, youGotThis: 15 },
    replies: [],
  },
  {
    id: 'post-friendships-1',
    topic: 'friendships',
    handle: '3am-thoughts',
    text: "weirdest feeling is being in a group chat of 8 people and still feeling like nobody would notice if you muted it for a month.",
    isHeavy: false,
    createdAt: hours(6),
    reactions: { feelThis: 27, sendingHugs: 18, youGotThis: 9 },
    replies: [],
  },
  {
    id: 'post-friendships-2',
    topic: 'friendships',
    handle: 'lost-headphones',
    text: "sat next to someone new in art class and we actually talked about music for 20 minutes. small things feel huge when you've been lonely.",
    isHeavy: false,
    createdAt: hours(16),
    reactions: { feelThis: 12, sendingHugs: 10, youGotThis: 17 },
    replies: [],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'do i need an account, email, or password?',
    a: "nope. nothing like that. your private chat saves automatically right inside your browser so you don't have to remember a login. if you switch phones or clear your history, you can save your tiny backup code (like cloud-418) to reopen it.",
  },
  {
    q: 'how fast do you reply?',
    a: "honestly, we aren't an instant live chat. we're real teenagers (14–17) with school, homework, exams, and sleep. sometimes someone replies in 20 minutes, and sometimes it takes until the next evening. if you need someone right this second, check the helplines in the footer.",
  },
  {
    q: 'are you therapists or counselors?',
    a: "no — we're peers, not trained therapists or doctors. we can't diagnose anything or give medical advice. what we can do is actually listen like a friend who gets what being a teenager right now feels like.",
  },
  {
    q: 'who can read my private messages?',
    a: "only the person you messaged (or whichever one of us picks it up if you chose 'whoever is free'). if you're on a school chromebook or shared family laptop, remember that anyone using that same browser later could open the page unless you clear browser data or use an incognito window.",
  },
  {
    q: 'what does the quick exit button do?',
    a: "clicking 'quick exit' (or pressing Escape twice fast on your keyboard) immediately replaces this page with Google so hitting the browser Back button won't bring this site back up.",
  },
];

const svgDoodle = (svgInner: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" fill="none">${svgInner}</svg>`
  )}`;

export const SEED_DOODLES: DoodleItem[] = [
  {
    id: 'doodle-seed-1',
    handle: 'rain-on-glass',
    surface: 'light',
    caption: 'slow breaths tonight',
    createdAt: mins(38),
    hearts: 9,
    imageDataUrl: svgDoodle(
      `<path d="M55 95C55 72 78 60 98 68C108 50 135 45 154 58C174 48 205 60 208 82C225 84 235 98 228 112C221 124 202 126 184 126H84C66 126 55 114 55 95Z" stroke="#6D1D8E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M98 140L92 156M134 140L128 158M170 140L164 156M202 140L196 154" stroke="#9B7EDB" stroke-width="3.5" stroke-linecap="round"/><path d="M248 44L253 56L266 57L256 65L259 78L248 71L237 78L240 65L230 57L243 56Z" stroke="#C06C84" stroke-width="3" stroke-linejoin="round"/>`
    ),
  },
  {
    id: 'doodle-seed-2',
    handle: 'notebook-margins',
    surface: 'light',
    caption: 'scribbled out the math anxiety lol',
    createdAt: hours(2),
    hearts: 14,
    imageDataUrl: svgDoodle(
      `<path d="M40 96C58 46 86 132 108 84C128 40 150 136 176 88C198 48 224 126 250 86C262 68 274 72 282 92" stroke="#231B2E" stroke-width="4" stroke-linecap="round"/><circle cx="72" cy="48" r="10" stroke="#6D1D8E" stroke-width="3.2"/><path d="M222 44C230 34 246 42 238 56C230 66 218 58 222 44Z" stroke="#C06C84" stroke-width="3.2" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'doodle-seed-3',
    handle: 'midnight-tea',
    surface: 'light',
    caption: 'warm mug, phone face down',
    createdAt: hours(5),
    hearts: 17,
    imageDataUrl: svgDoodle(
      `<path d="M110 78H196V122C196 140 180 150 153 150C126 150 110 140 110 122V78Z" stroke="#6D1D8E" stroke-width="4" stroke-linejoin="round"/><path d="M196 88H212C222 88 226 102 220 114C215 122 204 124 196 122" stroke="#6D1D8E" stroke-width="4" stroke-linecap="round"/><path d="M132 62C126 50 138 42 132 30M156 60C150 48 162 40 156 28M178 62C172 50 184 42 178 30" stroke="#9B7EDB" stroke-width="3.2" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'doodle-seed-4',
    handle: 'quiet-corner',
    surface: 'light',
    caption: 'tiny frog says hang in there',
    createdAt: hours(9),
    hearts: 23,
    imageDataUrl: svgDoodle(
      `<circle cx="122" cy="70" r="14" stroke="#6D1D8E" stroke-width="3.6"/><circle cx="198" cy="70" r="14" stroke="#6D1D8E" stroke-width="3.6"/><circle cx="122" cy="70" r="4" fill="#231B2E"/><circle cx="198" cy="70" r="4" fill="#231B2E"/><path d="M98 106C98 84 124 72 160 72C196 72 222 84 222 106C222 130 194 142 160 142C126 142 98 130 98 106Z" stroke="#6D1D8E" stroke-width="3.8"/><path d="M134 108C148 118 172 118 186 108" stroke="#231B2E" stroke-width="3.4" stroke-linecap="round"/><circle cx="114" cy="106" r="5" fill="#C06C84" fill-opacity="0.55"/><circle cx="206" cy="106" r="5" fill="#C06C84" fill-opacity="0.55"/>`
    ),
  },
  {
    id: 'doodle-seed-5',
    handle: 'paper-planes',
    surface: 'light',
    caption: 'sending this one out into the void',
    createdAt: hours(13),
    hearts: 11,
    imageDataUrl: svgDoodle(
      `<path d="M72 96L238 44L176 138L140 104L72 96Z" stroke="#7C4DBA" stroke-width="4" stroke-linejoin="round"/><path d="M238 44L140 104" stroke="#7C4DBA" stroke-width="3.4" stroke-linecap="round"/><path d="M44 122C56 128 66 116 80 124M32 138C46 144 58 136 70 144" stroke="#C06C84" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/>`
    ),
  },
  {
    id: 'doodle-seed-6',
    handle: '3am-thoughts',
    surface: 'light',
    caption: 'waves calm my brain down',
    createdAt: hours(19),
    hearts: 15,
    imageDataUrl: svgDoodle(
      `<path d="M38 72C62 54 88 54 112 72C136 90 162 90 186 72C210 54 236 54 260 72C272 80 282 82 290 78" stroke="#9B7EDB" stroke-width="4" stroke-linecap="round"/><path d="M34 104C58 86 84 86 108 104C132 122 158 122 182 104C206 86 232 86 256 104C268 112 278 114 286 110" stroke="#6D1D8E" stroke-width="4" stroke-linecap="round"/><path d="M44 134C68 118 92 118 116 134C140 150 164 150 188 134C212 118 238 118 262 134" stroke="#C06C84" stroke-width="3.6" stroke-linecap="round"/>`
    ),
  },
];
