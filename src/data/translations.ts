import { Language, RoomTopic } from '../types';

export interface TranslationPack {
  brandName: string;
  brandSub: string;
  navHome: string;
  navTalk: string;
  navRooms: string;
  navWall: string;
  navAbout: string;
  navInvolved: string;
  vibeButton: string;
  vibeTitle: string;
  themeLabel: string;
  themeNight: string;
  themeDay: string;
  dyslexiaLabel: string;
  dyslexiaDesc: string;
  dataSaverLabel: string;
  dataSaverDesc: string;
  quickExit: string;
  quickExitHint: string;
  heroTitle: string;
  heroSub: string;
  heroMarginNote: string;
  welcomeBackPrefix: string;
  welcomeBackMid: string;
  welcomeBackAction: string;
  whoeverFreeName: string;
  openBackupCode: string;
  backupModalTitle: string;
  backupModalDesc: string;
  backupModalPlaceholder: string;
  backupModalSubmit: string;
  backupModalNotFound: string;
  actionTalkTitle: string;
  actionTalkDesc: string;
  actionTalkCta: string;
  actionRoomsTitle: string;
  actionRoomsDesc: string;
  actionRoomsCta: string;
  breatherTitle: string;
  breatherSub: string;
  breatherMarginNote: string;
  breatheLabel: string;
  breatheInhale: string;
  breatheHold: string;
  breatheExhale: string;
  breatheReady: string;
  breatheStart: string;
  breathePause: string;
  rainLabel: string;
  rainOn: string;
  rainOff: string;
  doodleLabel: string;
  doodleClear: string;
  doodleHint: string;
  doodleCaptionPlaceholder: string;
  doodleSubmit: string;
  doodleSubmitted: string;
  doodleViewWall: string;
  wallTitle: string;
  wallSub: string;
  wallReplayFade: string;
  wallDrawNew: string;
  wallCloseDraw: string;
  wallFeltThis: string;
  faqTitle: string;
  faqSub: string;
  crisisLead: string;
  crisisReminder: string;
  teamLoginLink: string;
  meetTeamTitle: string;
  meetTeamSub: string;
  statusTonight: string;
  statusExams: string;
  talkToLabel: string;
  whoeverCardTitle: string;
  whoeverCardDesc: string;
  whoeverCardCta: string;
  chatBack: string;
  chatSavedLocal: string;
  chatBackupLabel: string;
  chatCopyCode: string;
  chatCopied: string;
  chatSaveCard: string;
  chatPlaceholder: string;
  chatSend: string;
  chatEmptyHint: string;
  chatNameLabel: string;
  chatNamePlaceholder: string;
  chatAnonLabel: string;
  safetyTitle: string;
  safetyBody: string;
  roomsTitle: string;
  roomsSub: string;
  roomsTopics: Record<RoomTopic, string>;
  postingAs: string;
  rerollHandle: string;
  postPlaceholder: string;
  markHeavy: string;
  postButton: string;
  heavyOverlay: string;
  reactFeelThis: string;
  reactHugs: string;
  reactGotThis: string;
  replyToggle: string;
  replyPlaceholder: string;
  replySend: string;
  groundingTitle: string;
  groundingSub: string;
  groundingReset: string;
  groundingSteps: [string, string, string, string, string];
  rulesTitle: string;
  rulesItems: [string, string, string, string];
  hidePost: string;
  flagPost: string;
  hiddenBanner: string;
  flaggedBanner: string;
  undoAction: string;
  talkTopicsLabel: string;
  aboutTitle: string;
  aboutSub: string;
  aboutWhyLabel: string;
  aboutTalkTitle: string;
  aboutTalkDesc: string;
  aboutTalkCta: string;
  involvedTitle: string;
  involvedSub: string;
  involvedRolesTitle: string;
  involvedRoles: {
    listener: { title: string; desc: string };
    moderator: { title: string; desc: string };
    social: { title: string; desc: string };
    translator: { title: string; desc: string };
  };
  tellUsTitle: string;
  selectedRolePrefix: string;
  involvedNameLabel: string;
  contactLabel: string;
  contactPlaceholder: string;
  contactHint: string;
  anythingElseLabel: string;
  anythingElseOptional: string;
  anythingElsePlaceholder: string;
  under16Note: string;
  sendButton: string;
  sentConfirm: string;
  volunteerContactWarn: string;
  founderBoxTitle: string;
  founderBoxSub: string;
  founderBoxPlaceholder: string;
  founderBoxGmailCta: string;
  founderBoxMailtoCta: string;
  founderBoxEmptyWarn: string;
  founderBoxSentNote: string;
}

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'English',
  hi: 'हिन्दी',
  gu: 'ગુજરાતી',
  ar: 'العربية',
};

export const TRANSLATIONS: Record<Language, TranslationPack> = {
  en: {
    brandName: 'The Project Us Network',
    brandSub: 'by teens, for teens',
    navHome: 'home',
    navTalk: 'talk 1-on-1',
    navRooms: 'rooms',
    navWall: 'doodle wall',
    navAbout: 'about us',
    navInvolved: 'get involved',
    vibeButton: 'vibe & access',
    vibeTitle: 'make it comfy',
    themeLabel: 'room lighting',
    themeNight: 'lo-fi midnight',
    themeDay: 'warm paper',
    dyslexiaLabel: 'dyslexia-friendly font',
    dyslexiaDesc: 'wider spacing & steady letters',
    dataSaverLabel: 'data saver',
    dataSaverDesc: 'turns off animations for slow wi-fi',
    quickExit: 'quick exit (esc ×2)',
    quickExitHint: 'tap twice or press esc twice to jump straight to google',
    heroTitle: 'got something on your mind?',
    heroSub:
      "you don't have to have it all figured out before you talk about it. we're teenagers too. pick someone from our team to message, read what other people are going through, or just hang out here for a bit.",
    heroMarginNote: 'no accounts, no emails, no weird tracking',
    welcomeBackPrefix: 'welcome back — your chat with',
    welcomeBackMid: 'is saved here',
    welcomeBackAction: 'tap to open →',
    whoeverFreeName: 'someone on the team',
    openBackupCode: 'open with backup code',
    backupModalTitle: 'open a saved chat',
    backupModalDesc:
      'if you saved a short code like cloud-418 from another browser or phone, type it below.',
    backupModalPlaceholder: 'e.g. cloud-418',
    backupModalSubmit: 'open my chat',
    backupModalNotFound: "we couldn't find that code on this device yet. double-check the spelling?",
    actionTalkTitle: 'talk to someone on the team',
    actionTalkDesc:
      'private 1-on-1 chat with another teen who actually listens. no password needed.',
    actionTalkCta: 'meet the team →',
    actionRoomsTitle: 'go to the community rooms',
    actionRoomsDesc:
      'read anonymous notes from other teens or leave something off your chest.',
    actionRoomsCta: 'browse the rooms →',
    breatherTitle: 'take a breather',
    breatherSub: 'stay on this card as long as you need before typing anything.',
    breatherMarginNote: 'zero rush',
    breatheLabel: '4-7-8 breathing',
    breatheInhale: 'breathe in (4)',
    breatheHold: 'hold gently (7)',
    breatheExhale: 'let it out (8)',
    breatheReady: 'tap to start',
    breatheStart: 'start',
    breathePause: 'pause',
    rainLabel: 'soft rain & lo-fi static',
    rainOn: 'rain playing — tap to mute',
    rainOff: 'play soft rain',
    doodleLabel: 'stress-doodle pad',
    doodleClear: 'clear',
    doodleHint: 'scribble anything here',
    doodleCaptionPlaceholder: 'optional short note for the wall...',
    doodleSubmit: 'send to wall',
    doodleSubmitted: 'added to the wall',
    doodleViewWall: 'see the wall →',
    wallTitle: 'doodle & message wall',
    wallSub: 'stress doodles and quiet notes from teens here, fading in gently one by one.',
    wallReplayFade: 'replay fade-in',
    wallDrawNew: 'draw & add yours',
    wallCloseDraw: 'close pad',
    wallFeltThis: 'felt this',
    faqTitle: 'fair questions',
    faqSub: 'honest answers without the fine print.',
    crisisLead: 'if you need immediate help right now, real humans are awake 24/7:',
    crisisReminder:
      'shared device reminder: if you are on a school laptop or shared family computer, close this tab when you are done or tap quick exit.',
    teamLoginLink: 'team login',
    meetTeamTitle: 'pick who you want to talk to',
    meetTeamSub:
      "we're real teenagers juggling homework, part-time shifts, and life. we read every message carefully, even if it takes a little while to write back.",
    statusTonight: 'checking messages tonight',
    statusExams: 'busy with exams — replies might take a day',
    talkToLabel: 'message',
    whoeverCardTitle: 'whoever is free first',
    whoeverCardDesc:
      "don't feel like choosing? send your note to our shared inbox and whichever one of us finishes homework first will pick it up.",
    whoeverCardCta: 'message whoever is free →',
    chatBack: 'back',
    chatSavedLocal: 'saved automatically in this browser',
    chatBackupLabel: 'backup code:',
    chatCopyCode: 'copy',
    chatCopied: 'copied',
    chatSaveCard: 'save code to camera roll',
    chatPlaceholder: "write whatever is on your mind... there's no wrong way to start.",
    chatSend: 'send',
    chatEmptyHint: 'say hey, vent about your day, or just drop one sentence. only you and the person you messaged see this.',
    chatNameLabel: 'your name (optional):',
    chatNamePlaceholder: 'leave blank to stay anonymous',
    chatAnonLabel: 'anonymous',
    safetyTitle: "hey — you don't have to carry this alone.",
    safetyBody:
      'we are fellow teenagers and we care about you, so we want to make sure you also have real 24/7 support if tonight feels unsafe. you can still send your message, or tap below to reach someone trained right now:',
    roomsTitle: 'community rooms',
    roomsSub: 'quiet corners to read and share anonymously. no follower counts, no clout.',
    roomsTopics: {
      school: 'school stress',
      identity: 'identity & lgbtq+',
      family: 'family pressure',
      hobbies: 'hobbies & distractions',
      friendships: 'friendships & loneliness',
    },
    postingAs: 'posting as',
    rerollHandle: 'reroll name',
    postPlaceholder: 'share something honest, or a tiny thing keeping you going today...',
    markHeavy: 'mark as heavy topic (blurs behind a tap)',
    postButton: 'post anonymously',
    heavyOverlay: 'heavy topic — tap to read',
    reactFeelThis: 'i feel this too',
    reactHugs: 'sending hugs',
    reactGotThis: 'you got this',
    replyToggle: 'leave a kind note',
    replyPlaceholder: 'write a gentle reply...',
    replySend: 'reply',
    groundingTitle: '5-4-3-2-1 grounding',
    groundingSub: 'tap each step as you notice it around you',
    groundingReset: 'reset',
    groundingSteps: [
      '5 things you can see right now',
      '4 things you can touch or feel',
      '3 sounds you can hear',
      '2 things you can smell',
      '1 small thing you appreciate today',
    ],
    rulesTitle: 'house rules (quick reminder)',
    rulesItems: [
      'be kind — everyone here is trying to get through their day.',
      'share from your own experience, no medical or therapy advice.',
      'keep real names, schools, and personal info out of posts.',
      'check the heavy topic box if your post mentions intense stuff.',
    ],
    hidePost: 'hide',
    flagPost: 'flag',
    hiddenBanner: 'post tucked away for this browser.',
    flaggedBanner: 'flagged & hidden — thanks for keeping this room safe.',
    undoAction: 'undo',
    talkTopicsLabel: 'always down to talk about',
    aboutTitle: 'about us',
    aboutSub: 'the 4 people behind this right now — who we are and why we do what we do here.',
    aboutWhyLabel: 'why i do what i do here',
    aboutTalkTitle: 'got something you want to talk through?',
    aboutTalkDesc: 'if you ever just want a chill 1-on-1 chat with someone from our team, we’re right here.',
    aboutTalkCta: 'talk to us 1-on-1 →',
    involvedTitle: 'get involved',
    involvedSub:
      'pick a role if one fits, tell us a bit about yourself, or write straight to the co-founders.',
    involvedRolesTitle: 'ways to pitch in',
    involvedRoles: {
      listener: {
        title: 'peer listener',
        desc: 'check a few 1-on-1 inbox messages a week and reply like a thoughtful friend.',
      },
      moderator: {
        title: 'community room helper',
        desc: 'leave kind replies on lonely posts and help keep the rooms safe and supportive.',
      },
      social: {
        title: 'social media & flyers',
        desc: 'make simple posts, zine graphics, or printable flyers so more teens know we exist.',
      },
      translator: {
        title: 'translator',
        desc: 'help translate pages or check our Hindi, Gujarati, Arabic, or new language copy.',
      },
    },
    tellUsTitle: 'Tell us a bit',
    selectedRolePrefix: 'Helping with:',
    involvedNameLabel: 'First name or nickname',
    contactLabel: 'Instagram handle or email',
    contactPlaceholder: '@yourhandle',
    contactHint: 'Only the team sees this. We just need a way to reply.',
    anythingElseLabel: 'Anything else?',
    anythingElseOptional: '(optional)',
    anythingElsePlaceholder: "Where you're from, what you're good at, ideas...",
    under16Note: "If you're under 16, maybe let a parent or guardian know you're signing up.",
    sendButton: 'Send to team',
    sentConfirm: "sent straight to Joshita's team inbox! she'll reach out soon.",
    volunteerContactWarn: 'drop your Instagram handle or email so Joshita can reply.',
    founderBoxTitle: 'message the co-founder',
    founderBoxSub: 'talk directly to our co-founder, dwisha!',
    founderBoxPlaceholder: 'write whatever you want to say...',
    founderBoxGmailCta: 'send via gmail',
    founderBoxMailtoCta: 'or open default mail app',
    founderBoxEmptyWarn: 'write something in the box first.',
    founderBoxSentNote: 'opened Gmail pre-filled to dwisha.275@gmail.com & saved a copy here.',
  },
  hi: {
    brandName: 'The Project Us Network',
    brandSub: 'किशोरों द्वारा, किशोरों के लिए',
    navHome: 'होम',
    navTalk: '1-ऑन-1 बात',
    navRooms: 'कम्युनिटी रूम्स',
    navWall: 'डूडल वॉल',
    navAbout: 'हमारे बारे में',
    navInvolved: 'जुड़ें',
    vibeButton: 'वाइब और सेटिंग्स',
    vibeTitle: 'अपने हिसाब से सेट करें',
    themeLabel: 'स्क्रीन लाइटिंग',
    themeNight: 'लो-फ़ाई मिडनाइट',
    themeDay: 'गर्म कागज़',
    dyslexiaLabel: 'डिस्लेक्सिया-फ्रेंडली फ़ॉन्ट',
    dyslexiaDesc: 'चौड़े अक्षर और आसान स्पेसिंग',
    dataSaverLabel: 'डेटा सेवर',
    dataSaverDesc: 'धीमे वाई-फ़ाई के लिए एनीमेशन बंद',
    quickExit: 'तुरंत बाहर निकलें (esc ×2)',
    quickExitHint: 'सीधे गूगल पर जाने के लिए दो बार दबाएं',
    heroTitle: 'मन में कुछ चल रहा है?',
    heroSub:
      'बात करने से पहले सब कुछ समझ लेना ज़रूरी नहीं है। हम भी आपकी तरह टीनएजर्स हैं। हमारी टीम में से किसी को मैसेज करें, दूसरों की बातें पढ़ें, या बस थोड़ी देर यहाँ रुकें।',
    heroMarginNote: 'कोई अकाउंट नहीं, कोई ईमेल नहीं',
    welcomeBackPrefix: 'वापसी पर स्वागत है —',
    welcomeBackMid: 'के साथ आपकी चैट यहाँ सेव है',
    welcomeBackAction: 'खोलने के लिए टैप करें →',
    whoeverFreeName: 'टीम का कोई साथी',
    openBackupCode: 'बैकअप कोड से खोलें',
    backupModalTitle: 'सेव की गई चैट खोलें',
    backupModalDesc:
      'अगर आपने किसी दूसरे फोन से cloud-418 जैसा छोटा कोड सेव किया था, तो नीचे लिखें।',
    backupModalPlaceholder: 'जैसे cloud-418',
    backupModalSubmit: 'चैट खोलें',
    backupModalNotFound: 'यह कोड अभी इस ब्राउज़र में नहीं मिला। स्पेलिंग जांचें?',
    actionTalkTitle: 'टीम के किसी साथी से बात करें',
    actionTalkDesc: 'एक ऐसे टीनएजर से प्राइवेट चैट जो सच में आपकी बात सुनेगा। बिना किसी पासवर्ड के।',
    actionTalkCta: 'टीम से मिलें →',
    actionRoomsTitle: 'कम्युनिटी रूम्स में जाएं',
    actionRoomsDesc: 'दूसरे टीनएजर्स के गुमनाम नोट्स पढ़ें या अपने मन की बात लिखें।',
    actionRoomsCta: 'रूम्स देखें →',
    breatherTitle: 'थोड़ी सांस लें',
    breatherSub: 'कुछ भी लिखने से पहले जितनी देर चाहें यहाँ रुकें।',
    breatherMarginNote: 'कोई जल्दी नहीं',
    breatheLabel: '4-7-8 ब्रीदिंग',
    breatheInhale: 'सांस अंदर लें (4)',
    breatheHold: 'आराम से रोकें (7)',
    breatheExhale: 'धीरे छोड़ें (8)',
    breatheReady: 'शुरू करने के लिए टैप करें',
    breatheStart: 'शुरू करें',
    breathePause: 'रोकें',
    rainLabel: 'हल्की बारिश की आवाज़',
    rainOn: 'बारिश चल रही है — बंद करें',
    rainOff: 'हल्की बारिश चलाएं',
    doodleLabel: 'डूडल पैड',
    doodleClear: 'साफ़ करें',
    doodleHint: 'यहाँ कुछ भी बनाएं',
    doodleCaptionPlaceholder: 'वॉल के लिए छोटा सा नोट (वैकल्पिक)...',
    doodleSubmit: 'वॉल पर भेजें',
    doodleSubmitted: 'वॉल पर जुड़ गया',
    doodleViewWall: 'वॉल देखें →',
    wallTitle: 'डूडल और मैसेज वॉल',
    wallSub: 'यहाँ के किशोरों के स्ट्रेस डूडल और छोटे नोट, जो धीरे-धीरे सामने उभरते हैं।',
    wallReplayFade: 'फिर से देखें',
    wallDrawNew: 'अपना डूडल जोड़ें',
    wallCloseDraw: 'पैड बंद करें',
    wallFeltThis: 'दिल से जुड़ा',
    faqTitle: 'ज़रूरी सवाल',
    faqSub: 'बिना किसी उलझन के सीधे जवाब।',
    crisisLead: 'अगर आपको अभी तुरंत मदद चाहिए, तो 24/7 मदद उपलब्ध है:',
    crisisReminder:
      'शेयर्ड डिवाइस चेतावनी: अगर आप स्कूल या घर के साझा कंप्यूटर पर हैं, तो काम पूरा होने पर यह टैब बंद कर दें।',
    teamLoginLink: 'टीम लॉगिन',
    meetTeamTitle: 'चुनें आप किससे बात करना चाहते हैं',
    meetTeamSub:
      'हम असली टीनएजर्स हैं जो स्कूल और पढ़ाई के बीच समय निकालते हैं। जवाब आने में थोड़ा वक्त लग सकता है, पर हम हर बात ध्यान से पढ़ते हैं।',
    statusTonight: 'आज रात मैसेज देख रहे हैं',
    statusExams: 'परीक्षाओं में व्यस्त — जवाब में एक दिन लग सकता है',
    talkToLabel: 'मैसेज करें',
    whoeverCardTitle: 'जो सबसे पहले फ्री हो',
    whoeverCardDesc:
      'चुनना मुश्किल लग रहा है? अपना नोट हमारे शेयर किए गए इनबॉक्स में भेजें और जो भी फ्री होगा वो जवाब देगा।',
    whoeverCardCta: 'किसी को भी मैसेज करें →',
    chatBack: 'वापस',
    chatSavedLocal: 'इस ब्राउज़र में अपने आप सेव',
    chatBackupLabel: 'बैकअप कोड:',
    chatCopyCode: 'कॉपी',
    chatCopied: 'कॉपी हो गया',
    chatSaveCard: 'कोड इमेज सेव करें',
    chatPlaceholder: 'मन में जो भी है लिखें... शुरू करने का कोई तय तरीका नहीं है।',
    chatSend: 'भेजें',
    chatEmptyHint: 'सिर्फ आप और जिनसे आप बात कर रहे हैं, वही इसे देख सकते हैं।',
    chatNameLabel: 'आपका नाम (वैकल्पिक):',
    chatNamePlaceholder: 'गुमनाम रहने के लिए खाली छोड़ें',
    chatAnonLabel: 'गुमनाम',
    safetyTitle: 'सुनो — आपको यह अकेले नहीं संभालना है।',
    safetyBody:
      'हम भी किशोर हैं और आपकी परवाह करते हैं। अगर अभी स्थिति भारी लग रही है, तो आप अभी भी मैसेज भेज सकते हैं या नीचे 24/7 हेल्पलाइन पर बात कर सकते हैं:',
    roomsTitle: 'कम्युनिटी रूम्स',
    roomsSub: 'बिना नाम और बिना किसी दबाव के पढ़ने और साझा करने की शांत जगह।',
    roomsTopics: {
      school: 'स्कूल का तनाव',
      identity: 'पहचान और LGBTQ+',
      family: 'परिवार का दबाव',
      hobbies: 'शौक और ध्यान बंटाना',
      friendships: 'दोस्ती और अकेलापन',
    },
    postingAs: 'आपका नाम',
    rerollHandle: 'नाम बदलें',
    postPlaceholder: 'कोई सच्ची बात लिखें, या कुछ छोटा जो आज आपको संभाले हुए है...',
    markHeavy: 'गंभीर विषय के रूप में चिह्नित करें',
    postButton: 'गुमनाम पोस्ट करें',
    heavyOverlay: 'गंभीर विषय — पढ़ने के लिए टैप करें',
    reactFeelThis: 'मैं भी ऐसा महसूस करता हूँ',
    reactHugs: 'गले लगा रहा हूँ',
    reactGotThis: 'आप कर लेंगे',
    replyToggle: 'प्यारा जवाब लिखें',
    replyPlaceholder: 'कुछ अच्छा लिखें...',
    replySend: 'जवाब भेजें',
    groundingTitle: '5-4-3-2-1 ग्राउंडिंग',
    groundingSub: 'आसपास महसूस होने पर हर कदम पर टैप करें',
    groundingReset: 'रीसेट',
    groundingSteps: [
      '5 चीज़ें जो आप अभी देख सकते हैं',
      '4 चीज़ें जिन्हें आप छू या महसूस कर सकते हैं',
      '3 आवाज़ें जो आप सुन सकते हैं',
      '2 चीज़ें जिनकी खुशबू आप महसूस कर सकते हैं',
      '1 छोटी चीज़ जिसकी आप आज कद्र करते हैं',
    ],
    rulesTitle: 'रूम के नियम (छोटा सा ध्यान)',
    rulesItems: [
      'दयालु रहें — यहाँ हर कोई अपने दिन से गुज़रने की कोशिश कर रहा है।',
      'अपना अनुभव साझा करें, कोई मेडिकल या थेरेपी सलाह न दें।',
      'असली नाम, स्कूल और निजी जानकारी पोस्ट से दूर रखें।',
      'अगर बात बहुत भारी है, तो गंभीर विषय वाला बॉक्स चुनें।',
    ],
    hidePost: 'छुपाएं',
    flagPost: 'रिपोर्ट',
    hiddenBanner: 'यह पोस्ट आपके लिए छुपा दी गई है।',
    flaggedBanner: 'रिपोर्ट और छुपाया गया — कम्युनिटी को सुरक्षित रखने के लिए धन्यवाद।',
    undoAction: 'वापस लाएं',
    talkTopicsLabel: 'आप किस बारे में बात कर सकते हैं',
    aboutTitle: 'हमारे बारे में',
    aboutSub: 'अभी इसके पीछे जो 4 लोग हैं — हम कौन हैं और यहाँ यह काम क्यों करते हैं।',
    aboutWhyLabel: 'मैं यहाँ यह क्यों करता/करती हूँ',
    aboutTalkTitle: 'मन में कुछ चल रहा है?',
    aboutTalkDesc: 'अगर आप हमारी टीम में से किसी से 1-ऑन-1 बात करना चाहते हैं, तो हम यहीं हैं।',
    aboutTalkCta: '1-ऑन-1 बात करें →',
    involvedTitle: 'टीम से जुड़ें',
    involvedSub:
      'कोई भूमिका चुनें, अपने बारे में थोड़ा लिखें, या सीधे को-फाउंडर्स को मैसेज भेजें।',
    involvedRolesTitle: 'मदद करने के तरीके',
    involvedRoles: {
      listener: {
        title: 'पीयर लिसनर',
        desc: 'हफ्ते में कुछ 1-ऑन-1 मैसेज पढ़ें और एक समझदार दोस्त की तरह जवाब दें।',
      },
      moderator: {
        title: 'कम्युनिटी रूम हेल्पर',
        desc: 'रूम्स में प्यारे जवाब लिखें और जगह को सुरक्षित बनाए रखने में मदद करें।',
      },
      social: {
        title: 'सोशल मीडिया और फ़्लायर्स',
        desc: 'पोस्ट या पोस्टर बनाएं ताकि ज़्यादा टीनएजर्स को हमारे बारे में पता चले।',
      },
      translator: {
        title: 'अनुवादक',
        desc: 'अन्य भाषाओं में पेज का अनुवाद करने या जांचने में मदद करें।',
      },
    },
    tellUsTitle: 'अपने बारे में थोड़ा बताएं',
    selectedRolePrefix: 'चुनी गई भूमिका:',
    involvedNameLabel: 'पहला नाम या निकनेम',
    contactLabel: 'इंस्टाग्राम हैंडल या ईमेल',
    contactPlaceholder: '@yourhandle',
    contactHint: 'इसे सिर्फ टीम देखती है। हमें बस जवाब देने का एक तरीका चाहिए।',
    anythingElseLabel: 'कुछ और?',
    anythingElseOptional: '(वैकल्पिक)',
    anythingElsePlaceholder: 'आप कहाँ से हैं, आपकी खूबियाँ, कोई आइडिया...',
    under16Note: 'अगर आपकी उम्र 16 से कम है, तो साइन अप करने के बारे में माता-पिता या अभिभावक को बता दें।',
    sendButton: 'टीम को भेजें',
    sentConfirm: 'जोशिता के टीम इनबॉक्स में भेज दिया गया! वह जल्द संपर्क करेंगी।',
    volunteerContactWarn: 'ताकि जोशिता जवाब दे सकें, अपना इंस्टाग्राम हैंडल या ईमेल लिखें।',
    founderBoxTitle: 'को-फाउंडर को मैसेज भेजें',
    founderBoxSub: 'सीधे हमारी को-फाउंडर द्विशा से बात करें!',
    founderBoxPlaceholder: 'जो भी बताना चाहते हैं यहाँ लिखें...',
    founderBoxGmailCta: 'जीमेल से भेजें',
    founderBoxMailtoCta: 'या डिफ़ॉल्ट मेल ऐप खोलें',
    founderBoxEmptyWarn: 'भेजने से पहले बॉक्स में कुछ लिखें।',
    founderBoxSentNote: 'dwisha.275@gmail.com के लिए जीमेल खुल गया है और कॉपी सेव है।',
  },
  gu: {
    brandName: 'The Project Us Network',
    brandSub: 'કિશોરો દ્વારા, કિશોરો માટે',
    navHome: 'હોમ',
    navTalk: '1-ઓન-1 વાત',
    navRooms: 'કોમ્યુનિટી રૂમ્સ',
    navWall: 'ડૂડલ વોલ',
    navAbout: 'અમારા વિશે',
    navInvolved: 'જોડાઓ',
    vibeButton: 'વાઇબ અને સેટિંગ્સ',
    vibeTitle: 'તમારી રીતે સેટ કરો',
    themeLabel: 'લાઇટિંગ',
    themeNight: 'લો-ફાઈ મિડનાઇટ',
    themeDay: 'હૂંફાળો કાગળ',
    dyslexiaLabel: 'ડિસ્લેક્સિયા-ફ્રેન્ડલી ફોન્ટ',
    dyslexiaDesc: 'વાંચવામાં સરળ અને પહોળા અક્ષરો',
    dataSaverLabel: 'ડેટા સેવર',
    dataSaverDesc: 'ધીમા વાઇ-ફાઇ માટે એનિમેશન બંધ',
    quickExit: 'ઝડપી બહાર નીકળો (esc ×2)',
    quickExitHint: 'સીધા ગૂગલ પર જવા બે વાર દબાવો',
    heroTitle: 'મનમાં કંઈક ચાલી રહ્યું છે?',
    heroSub:
      'વાત કરતા પહેલા બધું જ સમજાઈ જવું જરૂરી નથી. અમે પણ તમારા જેવા જ ટીનેજર્સ છીએ. અમારી ટીમમાંથી કોઈને મેસેજ કરો, બીજાની વાતો વાંચો, અથવા બસ થોડી વાર અહીં રહો.',
    heroMarginNote: 'કોઈ એકાઉન્ટ નહીં, કોઈ ઈમેલ નહીં',
    welcomeBackPrefix: 'પાછા આવ્યા બદલ સ્વાગત —',
    welcomeBackMid: 'સાથેની તમારી ચેટ અહીં સેવ છે',
    welcomeBackAction: 'ખોલવા માટે ટેપ કરો →',
    whoeverFreeName: 'ટીમમાંથી કોઈ સાથી',
    openBackupCode: 'બેકઅપ કોડથી ખોલો',
    backupModalTitle: 'સેવ કરેલી ચેટ ખોલો',
    backupModalDesc:
      'જો તમે બીજા ડિવાઇસમાંથી cloud-418 જેવો ટૂંકો કોડ સેવ કર્યો હોય, તો નીચે લખો.',
    backupModalPlaceholder: 'દા.ત. cloud-418',
    backupModalSubmit: 'ચેટ ખોલો',
    backupModalNotFound: 'આ કોડ અત્યારે મળ્યો નથી. સ્પેલિંગ તપાસો?',
    actionTalkTitle: 'ટીમના કોઈ સભ્ય સાથે વાત કરો',
    actionTalkDesc: 'એક ટીનેજર સાથે ખાનગી ચેટ જે ખરેખર તમારી વાત સાંભળશે. પાસવર્ડ વગર.',
    actionTalkCta: 'ટીમને મળો →',
    actionRoomsTitle: 'કોમ્યુનિટી રૂમ્સમાં જાઓ',
    actionRoomsDesc: 'અન્ય ટીનેજર્સની અનામી વાતો વાંચો અથવા તમારા મનની વાત લખો.',
    actionRoomsCta: 'રૂમ્સ જુઓ →',
    breatherTitle: 'થોડો શ્વાસ લો',
    breatherSub: 'કંઈ પણ લખતા પહેલા જેટલી વાર ગમે તેટલી વાર અહીં રોકાઈ શકો છો.',
    breatherMarginNote: 'કોઈ ઉતાવળ નહીં',
    breatheLabel: '4-7-8 શ્વાસ',
    breatheInhale: 'શ્વાસ અંદર લો (4)',
    breatheHold: 'શાંતિથી રોકો (7)',
    breatheExhale: 'ધીમે બહાર કાઢો (8)',
    breatheReady: 'શરૂ કરવા ટેપ કરો',
    breatheStart: 'શરૂ કરો',
    breathePause: 'રોકો',
    rainLabel: 'હળવો વરસાદ અને લો-ફાઈ અવાજ',
    rainOn: 'વરસાદ ચાલુ છે — બંધ કરો',
    rainOff: 'હળવો વરસાદ વગાડો',
    doodleLabel: 'ડૂડલ પેડ',
    doodleClear: 'સાફ કરો',
    doodleHint: 'અહીં કંઈ પણ દોરો',
    doodleCaptionPlaceholder: 'વોલ માટે નાની નોંધ (વૈકલ્પિક)...',
    doodleSubmit: 'વોલ પર મોકલો',
    doodleSubmitted: 'વોલ પર ઉમેરાયું',
    doodleViewWall: 'વોલ જુઓ →',
    wallTitle: 'ડૂડલ અને મેસેજ વોલ',
    wallSub: 'અહીંના ટીનેજર્સના સ્ટ્રેસ ડૂડલ્સ અને નાના મેસેજ, જે ધીમે-ધીમે વોલ પર દેખાય છે.',
    wallReplayFade: 'ફરીથી જુઓ',
    wallDrawNew: 'તમારું ડૂડલ દોરો',
    wallCloseDraw: 'પેડ બંધ કરો',
    wallFeltThis: 'ગમ્યું',
    faqTitle: 'સરળ સવાલો',
    faqSub: 'કોઈ પણ આડવાત વગરના સાચા જવાબો.',
    crisisLead: 'જો તમને અત્યારે જ મદદની જરૂર હોય, તો 24/7 મદદ ઉપલબ્ધ છે:',
    crisisReminder:
      'શેર્ડ ડિવાઇસ સૂચના: જો તમે સ્કૂલ કે ઘરના સહિયારા કોમ્પ્યુટર પર હોવ, તો પૂરું થયા પછી આ ટેબ બંધ કરો.',
    teamLoginLink: 'ટીમ લોગિન',
    meetTeamTitle: 'તમે કોની સાથે વાત કરવા માંગો છો તે પસંદ કરો',
    meetTeamSub:
      'અમે પણ સ્કૂલ અને પરીક્ષાઓ વચ્ચે સમય કાઢતા ટીનેજર્સ છીએ. જવાબ આવવામાં થોડો સમય લાગી શકે છે, પણ અમે દરેક વાત ધ્યાનથી વાંચીએ છીએ.',
    statusTonight: 'આજે રાત્રે મેસેજ તપાસી રહ્યા છે',
    statusExams: 'પરીક્ષામાં વ્યસ્ત — જવાબમાં એક દિવસ લાગી શકે',
    talkToLabel: 'મેસેજ કરો',
    whoeverCardTitle: 'જે સૌથી પહેલા ફ્રી હોય',
    whoeverCardDesc:
      'પસંદ કરવામાં મુંઝવણ છે? અમારા કોમન ઇનબોક્સમાં મેસેજ મોકલો, જે ફ્રી હશે તે જવાબ આપશે.',
    whoeverCardCta: 'જે ફ્રી હોય તેને મેસેજ કરો →',
    chatBack: 'પાછા',
    chatSavedLocal: 'આ બ્રાઉઝરમાં આપમેળે સેવ',
    chatBackupLabel: 'બેકઅપ કોડ:',
    chatCopyCode: 'કોપી',
    chatCopied: 'કોપી થયું',
    chatSaveCard: 'કોડ કાર્ડ સેવ કરો',
    chatPlaceholder: 'મનમાં જે હોય તે લખો... શરૂ કરવાની કોઈ ખાસ રીત નથી.',
    chatSend: 'મોકલો',
    chatEmptyHint: 'ફક્ત તમે અને જેની સાથે વાત કરી રહ્યા છો તે જ આ જોઈ શકે છે.',
    chatNameLabel: 'તમારું નામ (વૈકલ્પિક):',
    chatNamePlaceholder: 'અનામી રહેવા માટે ખાલી રાખો',
    chatAnonLabel: 'અનામી',
    safetyTitle: 'સાંભળો — તમારે આ બધું એકલા ઉપાડવાની જરૂર નથી.',
    safetyBody:
      'અમે પણ ટીનેજર્સ છીએ અને તમારી કાળજી રાખીએ છીએ. જો અત્યારે પરિસ્થિતિ મુશ્કેલ લાગે, તો તમે હજી પણ મેસેજ મોકલી શકો છો અથવા નીચેની 24/7 હેલ્પલાઇન પર વાત કરી શકો છો:',
    roomsTitle: 'કોમ્યુનિટી રૂમ્સ',
    roomsSub: 'ફોલોઅર્સ કે દેખાડા વગર શાંતિથી વાંચવા અને લખવાની જગ્યા.',
    roomsTopics: {
      school: 'સ્કૂલનું ટેન્શન',
      identity: 'ઓળખ અને LGBTQ+',
      family: 'પરિવારનું દબાણ',
      hobbies: 'શોખ અને મન હળવું કરવું',
      friendships: 'મિત્રતા અને એકલતા',
    },
    postingAs: 'તમારું નામ',
    rerollHandle: 'નામ બદલો',
    postPlaceholder: 'મનની કોઈ સાચી વાત લખો, અથવા કોઈ નાની વાત જે તમને આજે હિંમત આપે છે...',
    markHeavy: 'ભારે વિષય તરીકે ચિહ્નિત કરો',
    postButton: 'અનામી પોસ્ટ કરો',
    heavyOverlay: 'ભારે વિષય — વાંચવા માટે ટેપ કરો',
    reactFeelThis: 'મને પણ આવું લાગે છે',
    reactHugs: 'હગ્સ મોકલું છું',
    reactGotThis: 'તમે કરી શકશો',
    replyToggle: 'સારો જવાબ લખો',
    replyPlaceholder: 'હૂંફાળો જવાબ લખો...',
    replySend: 'જવાબ આપો',
    groundingTitle: '5-4-3-2-1 ગ્રાઉન્ડિંગ',
    groundingSub: 'તમારી આસપાસ જે અનુભવાય તે મુજબ ટેપ કરો',
    groundingReset: 'રીસેટ',
    groundingSteps: [
      '5 વસ્તુઓ જે તમે અત્યારે જોઈ શકો છો',
      '4 વસ્તુઓ જેને તમે સ્પર્શી શકો છો',
      '3 અવાજો જે તમે સાંભળી શકો છો',
      '2 વસ્તુઓ જેની ગંધ તમે લઈ શકો છો',
      '1 નાની વાત જેની તમને આજે કદર છે',
    ],
    rulesTitle: 'રૂમના નિયમો',
    rulesItems: [
      'દયાળુ રહો — અહીં દરેક જણ પોતાનો દિવસ પસાર કરવાની કોશિશ કરી રહ્યું છે.',
      'તમારો પોતાનો અનુભવ શેર કરો, મેડિકલ સલાહ નહીં.',
      'સાચા નામ, સ્કૂલ કે અંગત માહિતી પોસ્ટમાં ન લખો.',
      'જો વાત ભારે હોય, તો ભારે વિષયનો વિકલ્પ પસંદ કરો.',
    ],
    hidePost: 'છુપાવો',
    flagPost: 'ફ્લેગ',
    hiddenBanner: 'આ પોસ્ટ તમારા માટે છુપાવવામાં આવી છે.',
    flaggedBanner: 'ફ્લેગ અને છુપાવેલ — રૂમને સુરક્ષિત રાખવા બદલ આભાર.',
    undoAction: 'પાછું લાવો',
    talkTopicsLabel: 'તમે કઈ વાતો વિશે વાત કરી શકો છો',
    aboutTitle: 'અમારા વિશે',
    aboutSub: 'અત્યારે આ પાછળ રહેલા 4 લોકો — અમે કોણ છીએ અને અહીં આ કામ કેમ કરીએ છીએ.',
    aboutWhyLabel: 'હું અહીં આ કામ કેમ કરું છું',
    aboutTalkTitle: 'મનમાં કોઈ વાત શેર કરવી છે?',
    aboutTalkDesc: 'જો તમારે અમારી ટીમમાંથી કોઈ સાથે 1-ઓન-1 વાત કરવી હોય, તો અમે અહીં છીએ.',
    aboutTalkCta: '1-ઓન-1 વાત કરો →',
    involvedTitle: 'ટીમ સાથે જોડાઓ',
    involvedSub:
      'કોઈ ભૂમિકા પસંદ કરો, તમારા વિશે થોડું જણાવો, અથવા સીધો કો-ફાઉન્ડર્સને મેસેજ લખો.',
    involvedRolesTitle: 'મદદ કરવાની રીતો',
    involvedRoles: {
      listener: {
        title: 'પીયર લિસનર',
        desc: 'અઠવાડિયામાં થોડા 1-ઓન-1 મેસેજ વાંચો અને સાચા મિત્રની જેમ જવાબ આપો.',
      },
      moderator: {
        title: 'રૂમ હેલ્પર',
        desc: 'રૂમ્સમાં હૂંફાળા જવાબ આપો અને જગ્યાને સુરક્ષિત રાખવામાં મદદ કરો.',
      },
      social: {
        title: 'સોશિયલ મીડિયા અને ફ્લાયર્સ',
        desc: 'પોસ્ટ કે પોસ્ટર બનાવો જેથી વધુ ટીનેજર્સ સુધી અમારી વાત પહોંચે.',
      },
      translator: {
        title: 'અનુવાદક',
        desc: 'બીજી ભાષાઓમાં પેજનું ભાષાંતર કરવા કે ચકાસવામાં મદદ કરો.',
      },
    },
    tellUsTitle: 'અમને થોડું જણાવો',
    selectedRolePrefix: 'પસંદ કરેલ ભૂમિકા:',
    involvedNameLabel: 'પહેલું નામ અથવા નિકનેમ',
    contactLabel: 'ઇન્સ્ટાગ્રામ હેન્ડલ અથવા ઇમેઇલ',
    contactPlaceholder: '@yourhandle',
    contactHint: 'આ ફક્ત ટીમ જુએ છે. અમને જવાબ આપવા માટે એક રસ્તો જોઈએ છે.',
    anythingElseLabel: 'બીજું કંઈ?',
    anythingElseOptional: '(વૈકલ્પિક)',
    anythingElsePlaceholder: 'તમે ક્યાંથી છો, તમને શું આવડે છે, કોઈ આઇડિયા...',
    under16Note: 'જો તમે 16 વર્ષથી નાના હોવ, તો સાઇન અપ કરતા પહેલા માતાપિતા કે વાલીને જાણ કરજો.',
    sendButton: 'ટીમને મોકલો',
    sentConfirm: 'જોશિતાના ટીમ ઇનબોક્સમાં મોકલાયું છે! તે જલ્દી સંપર્ક કરશે.',
    volunteerContactWarn: 'જોશિતા જવાબ આપી શકે તે માટે તમારું ઇન્સ્ટાગ્રામ હેન્ડલ અથવા ઇમેઇલ લખો.',
    founderBoxTitle: 'કો-ફાઉન્ડરને મેસેજ મોકલો',
    founderBoxSub: 'સીધા અમારી કો-ફાઉન્ડર દ્વિશા સાથે વાત કરો!',
    founderBoxPlaceholder: 'જે કહેવું હોય તે અહીં લખો...',
    founderBoxGmailCta: 'જીમેલથી મોકલો',
    founderBoxMailtoCta: 'અથવા ડિફોલ્ટ મેઇલ એપ ખોલો',
    founderBoxEmptyWarn: 'મોકલતા પહેલા બોક્સમાં કંઈક લખો.',
    founderBoxSentNote: 'dwisha.275@gmail.com માટે જીમેલ ખુલ્યું છે અને કોપી સેવ થઈ છે.',
  },
  ar: {
    brandName: 'The Project Us Network',
    brandSub: 'من مراهقين، إلى مراهقين',
    navHome: 'الرئيسية',
    navTalk: 'دردشة خاصة',
    navRooms: 'غرف المجتمع',
    navWall: 'جدار الخربشات',
    navAbout: 'عنّا',
    navInvolved: 'شارك معنا',
    vibeButton: 'المظهر والوصول',
    vibeTitle: 'خلّي المكان مريح',
    themeLabel: 'إضاءة الشاشة',
    themeNight: 'منتصف الليل الهادئ',
    themeDay: 'ورق دافئ',
    dyslexiaLabel: 'خط مريح لعسر القراءة',
    dyslexiaDesc: 'تباعد أوسع وحروف أوضح',
    dataSaverLabel: 'توفير البيانات',
    dataSaverDesc: 'يوقف الحركات للإنترنت البطيء',
    quickExit: 'خروج سريع (esc ×2)',
    quickExitHint: 'اضغط مرتين للانتقال فوراً إلى غوغل',
    heroTitle: 'في شي شاغل بالك؟',
    heroSub:
      'مو لازم تكون مرتب كل أفكارك قبل ما تحكي. إحنا كمان مراهقين زيك. اختار حدا من فريقنا تراسله، اقرأ شو بمرّوا فيه غيرك، أو بس خليك هون شوي.',
    heroMarginNote: 'بدون حسابات، بدون إيميل، بدون تتبع',
    welcomeBackPrefix: 'أهلاً برجعتك — محادثتك مع',
    welcomeBackMid: 'محفوظة هون',
    welcomeBackAction: 'اضغط للفتح ←',
    whoeverFreeName: 'حدا من الفريق',
    openBackupCode: 'افتح برمز النسخة الاحتياطية',
    backupModalTitle: 'افتح محادثة محفوظة',
    backupModalDesc:
      'إذا حفظت رمز قصير مثل cloud-418 من جهاز تاني، اكتبه تحت.',
    backupModalPlaceholder: 'مثال: cloud-418',
    backupModalSubmit: 'افتح محادثتي',
    backupModalNotFound: 'ما لقينا هاد الرمز على هاد الجهاز. تأكد من الحروف؟',
    actionTalkTitle: 'احكي مع حدا من الفريق',
    actionTalkDesc: 'دردشة خاصة مع مراهق تاني بسمعك عن جد. بدون كلمة سر.',
    actionTalkCta: 'تعرّف على الفريق ←',
    actionRoomsTitle: 'روح على غرف المجتمع',
    actionRoomsDesc: 'اقرأ فضفضات مجهولة من مراهقين تانيين أو اكتب اللي بقلبك.',
    actionRoomsCta: 'تصفّح الغرف ←',
    breatherTitle: 'خد نفس',
    breatherSub: 'خليك هون قد ما بدك قبل ما تكتب أي إشي.',
    breatherMarginNote: 'على مهلك',
    breatheLabel: 'تنفس 4-7-8',
    breatheInhale: 'شهيق (4)',
    breatheHold: 'احبس النفس بلطف (7)',
    breatheExhale: 'زفير (8)',
    breatheReady: 'اضغط للبدء',
    breatheStart: 'ابدأ',
    breathePause: 'إيقاف مؤقت',
    rainLabel: 'صوت مطر هادئ',
    rainOn: 'المطر شغال — اضغط للكتم',
    rainOff: 'شغّل صوت المطر',
    doodleLabel: 'دفتر خربشة للتفريغ',
    doodleClear: 'مسح',
    doodleHint: 'خربش أي إشي هون',
    doodleCaptionPlaceholder: 'كلمة قصيرة للجدار (اختياري)...',
    doodleSubmit: 'ابعت للجدار',
    doodleSubmitted: 'انضاف للجدار',
    doodleViewWall: 'شوف الجدار ←',
    wallTitle: 'جدار الخربشات والرسائل',
    wallSub: 'خربشات تفريغ ورسائل لطيفة من مراهقين هون، بتظهر بهدوء وحدة ورا وحدة.',
    wallReplayFade: 'إعادة الظهور',
    wallDrawNew: 'ارسم وحدة كمان',
    wallCloseDraw: 'إغلاق الدفتر',
    wallFeltThis: 'حسيت فيها',
    faqTitle: 'أسئلة صريحة',
    faqSub: 'أجوبة واضحة بدون لف ودوران.',
    crisisLead: 'إذا محتاج مساعدة فورية هلأ، في ناس حقيقيين صاحيين 24/7:',
    crisisReminder:
      'تذكير للجهاز المشترك: إذا بتستخدم لابتوب مدرسة أو كمبيوتر العيلة، سكّر الصفحة لما تخلص أو استخدم الخروج السريع.',
    teamLoginLink: 'دخول الفريق',
    meetTeamTitle: 'اختار مين حاب تحكي معه',
    meetTeamSub:
      'إحنا مراهقين حقيقيين عندنا مدرسة وامتحانات وحياة. بنقرأ كل رسالة باهتمام، حتى لو أخذ الرد شوية وقت.',
    statusTonight: 'متواجدين الليلة للرد',
    statusExams: 'مشغولين بالامتحانات — ممكن الرد ياخد يوم',
    talkToLabel: 'راسل',
    whoeverCardTitle: 'أي حدا فاضي أول',
    whoeverCardDesc:
      'مو عارف تختار؟ ابعت رسالتك للصندوق المشترك وأول حدا فينا يخلص دراسته برد عليك.',
    whoeverCardCta: 'راسل أي حدا فاضي ←',
    chatBack: 'رجوع',
    chatSavedLocal: 'محفوظة تلقائياً بهاد المتصفح',
    chatBackupLabel: 'رمز الحفظ:',
    chatCopyCode: 'نسخ',
    chatCopied: 'تم النسخ',
    chatSaveCard: 'احفظ الرمز كصورة',
    chatPlaceholder: 'اكتب اللي ببالك... ما في طريقة غلط للبداية.',
    chatSend: 'إرسال',
    chatEmptyHint: 'احكي مرحبا، فضفض عن يومك، أو اكتب جملة وحدة. بس إنت والشخص اللي راسلته بتشوفوها.',
    chatNameLabel: 'اسمك (اختياري):',
    chatNamePlaceholder: 'اتركه فاضي لتبقى مجهول',
    chatAnonLabel: 'مجهول',
    safetyTitle: 'مهلاً — مو مضطر تشيل هاد الثقل لحالك.',
    safetyBody:
      'إحنا مراهقين زيك وبنهتم فيك، وعشان هيك بدنا نتأكد إنك بتقدر توصل لدعم حقيقي 24/7 إذا حاسس بخطر. لسا بتقدر تبعت رسالتك، أو تكبس تحت:',
    roomsTitle: 'غرف المجتمع',
    roomsSub: 'زوايا هادية للقراءة والمشاركة بدون اسم. بدون متابعين أو ضغط.',
    roomsTopics: {
      school: 'ضغط المدرسة',
      identity: 'الهوية و LGBTQ+',
      family: 'ضغط الأهل',
      hobbies: 'هوايات وتشتيت لطيف',
      friendships: 'الصداقات والوحدة',
    },
    postingAs: 'بتنشر باسم',
    rerollHandle: 'غيّر الاسم',
    postPlaceholder: 'شارك إشي حقيقي، أو شغلة بسيطة مصبّراك اليوم...',
    markHeavy: 'تحديد كموضوع ثقيل (بتغطى بضغطة)',
    postButton: 'انشر بدون اسم',
    heavyOverlay: 'موضوع ثقيل — اضغط للقراءة',
    reactFeelThis: 'بحس نفس الإشي',
    reactHugs: 'ببعتلك حضن',
    reactGotThis: 'قدها وقدود',
    replyToggle: 'اترك كلمة لطيفة',
    replyPlaceholder: 'اكتب رد دافئ...',
    replySend: 'رد',
    groundingTitle: 'تثبيت الحواس 5-4-3-2-1',
    groundingSub: 'اضغط على كل خطوة لما تلاحظها حوليك',
    groundingReset: 'إعادة',
    groundingSteps: [
      '5 أشياء بتقدر تشوفها هلأ',
      '4 أشياء بتقدر تلمسها أو تحس فيها',
      '3 أصوات بتقدر تسمعها',
      '2 روائح بتقدر تشمها',
      '1 شغلة بسيطة ممتن إلها اليوم',
    ],
    rulesTitle: 'قواعد الغرفة اللطيفة',
    rulesItems: [
      'خليك لطيف — الكل هون بحاول يمرّق يومه بهدوء.',
      'احكي من تجربتك، بدون نصايح طبية أو تشخيص.',
      'خلّي الأسماء الحقيقية والمدارس والمعلومات الشخصية برّا المنشورات.',
      'فعّل خيار الموضوع الثقيل إذا كلامك فيه تفاصيل صعبة.',
    ],
    hidePost: 'إخفاء',
    flagPost: 'تبليغ',
    hiddenBanner: 'تم إخفاء المنشور بهاد المتصفح.',
    flaggedBanner: 'تم التبليغ والإخفاء — شكراً لحفاظك على أمان الغرفة.',
    undoAction: 'تراجع',
    talkTopicsLabel: 'شو ممكن تحكي معي عنه',
    aboutTitle: 'عنّا',
    aboutSub: 'الـ 4 أشخاص اللي ورا المشروع هلأ — مين إحنا وليش بنعمل هاد الشي هون.',
    aboutWhyLabel: 'ليش بعمل هاد الشي هون',
    aboutTalkTitle: 'في شي حاب تحكي فيه؟',
    aboutTalkDesc: 'إذا بدك تدردش 1-على-1 مع حدا من فريقنا، إحنا هون دايماً.',
    aboutTalkCta: 'احكي معنا 1-على-1 ←',
    involvedTitle: 'شارك معنا',
    involvedSub:
      'اختار دور بناسبك، احكيلنا شوي عن حالك، أو ابعت رسالة مباشرة للمؤسسين.',
    involvedRolesTitle: 'طرق للمساهمة',
    involvedRoles: {
      listener: {
        title: 'مستمع أقران',
        desc: 'اقرأ كم رسالة خاصة بالأسبوع ورد عليها بلطف مثل صديق حقيقي.',
      },
      moderator: {
        title: 'مساعد غرف المجتمع',
        desc: 'اترك ردود دافئة على المنشورات وساعد نخلي الغرف آمنة.',
      },
      social: {
        title: 'سوشال ميديا ومنشورات',
        desc: 'ساعد بتصميم بوستات أو منشورات تعريفية توصل لمراهقين أكتر.',
      },
      translator: {
        title: 'مترجم',
        desc: 'ساعد بترجمة الصفحات أو تدقيق النصوص العربية أو لغات تانية.',
      },
    },
    tellUsTitle: 'احكيلنا شوي عنك',
    selectedRolePrefix: 'الدور المختار:',
    involvedNameLabel: 'الاسم الأول أو اللقب',
    contactLabel: 'حساب إنستغرام أو الإيميل',
    contactPlaceholder: '@yourhandle',
    contactHint: 'بس الفريق بشوف هاد. بنحتاج بس طريقة نرد عليك فيها.',
    anythingElseLabel: 'أي إشي تاني؟',
    anythingElseOptional: '(اختياري)',
    anythingElsePlaceholder: 'من وين إنت، شو شاطر فيه، أفكار...',
    under16Note: 'إذا عمرك تحت 16، يفضّل تخبر أهلك أو ولي أمرك إنك بتسجّل.',
    sendButton: 'أرسل إلى الفريق',
    sentConfirm: 'تم الإرسال إلى صندوق فريق جوشيتا! ستتواصل معك قريباً.',
    volunteerContactWarn: 'اكتب حساب إنستغرام أو إيميلك حتى تتمكن جوشيتا من الرد عليك.',
    founderBoxTitle: 'راسل المؤسسة المشاركة',
    founderBoxSub: 'تواصل مباشرة مع المؤسسة المشاركة، دويشا!',
    founderBoxPlaceholder: 'اكتب أي إشي حاب تحكيه...',
    founderBoxGmailCta: 'ابعت عبر جيميل',
    founderBoxMailtoCta: 'أو افتح تطبيق البريد',
    founderBoxEmptyWarn: 'اكتب رسالة بالمربع أولاً.',
    founderBoxSentNote: 'انفتح جيميل لـ dwisha.275@gmail.com وتم حفظ نسخة هون.',
  },
};
