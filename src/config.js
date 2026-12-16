// ─────────────────────────────────────────────────────────────
//  EDIT EVERYTHING YOU WANT TO CHANGE IN THIS ONE FILE
// ─────────────────────────────────────────────────────────────

export const CONFIG = {
  // His name (used everywhere on the site)
  name: "Munchkin",

  // 🔐 THE 4-DIGIT CODE THAT OPENS THE LOCK  ← change this any time
  passcode: "8386",

  // Small hint shown under the keypad. Set to "" to hide it.
  hint: "Something only we know 💙",

  // How you sign off at the end of the letter / scroll
  sender: "Your Love",

  // false = he taps the gift box to open it. true = it opens by itself.
  autoOpenGift: false,

  // ── Gift box screen ────────────────────────────────────────
  giftTitle: "This is for you, my love",

  // ── Birthday page ──────────────────────────────────────────
  chip: "Today is all about you",
  shortWish:
    "Another year of you, and I'm still the luckiest person alive. Today the whole world gets to celebrate the man who makes mine so much brighter.",
  wishChips: ["Endless joy", "Good health & peace", "Every dream coming true"],

  // 🎵 Background song (file is in public/audio/song.mp3). It starts when he taps the gift box.
  // volume goes from 0 (silent) to 1 (full). 0.5 is a nice medium.
  music: { src: "audio/song.mp3", volume: 0.5 },

  // 📸 PICTURES + the little text under each one.
  // 1. Put the picture files in the  public/photos  folder.
  // 2. Add one line per picture below:  { file: "name-of-file.jpg", caption: "text under it" }
  // Add as many as you like, any file name. Delete the lines you don't need.
  // (If a file is missing, a pretty placeholder shows instead.)
  photos: [
    { file: "1.jpeg", caption: "Us 💙" },
    { file: "2.jpeg", caption: "Yours" },
    { file: "3.jpeg", caption: "Forever" },
  ],

  askTitle: "I have something special for you…",
  askText: "Do you want to see what I have for you?",
  yesLabel: "Yes, show me 💙",
  noLabel: "No",

  // Popups shown when he clicks "No" (1st click, 2nd click, 3rd+ click)
  noMessages: [
    {
      emoji: "💔",
      title: "Wait… you clicked No?",
      text: "Your love is heartbroken right now. Why would you do that, Munchkin? 🥺",
    },
    {
      emoji: "😭",
      title: "Again?!",
      text: "You're breaking my heart into even smaller pieces… please go back.",
    },
    {
      emoji: "🥹",
      title: "Okay, last chance…",
      text: "Just click Yes, my love. I made this with all my heart. 💙",
    },
  ],
  noBackLabel: "I'm sorry, go back 💙",

  // ── The letter that burns (keep it short, he only sees it ~3 seconds) ──
  letter: {
    greeting: "My dearest Munchkin,",
    lines: [
      "Some words are far too precious for ordinary paper…",
      "so this letter will not stay for long.",
      "Read my heart while you can. 🔥",
    ],
  },
  letterSeconds: 3, // how long the letter stays before it burns

  // ── The birthday wish on the old scroll ────────────────────
  scroll: {
    title: "Happy Birthday, Munchkin",
    paragraphs: [
      "My love, today the world celebrates the day you were born, and I get to celebrate you — the way you laugh, the way you care, and the quiet strength you carry without ever making a show of it.",
      "You have a way of turning ordinary days into little gifts. With you, I have learned that love lives not only in the big moments, but in the small ones — a message at the right time, a hand to hold, a calm voice when everything else feels loud.",
      "On this special day I pray for you: good health, a peaceful heart, doors that open wider than you ever expected, and success in everything you put your hands to. May every dream you have been quietly carrying come true, and may this new year be your very best one yet.",
      "Thank you for being you. Thank you for choosing me. I will always be proud of you, always be on your side, and always be right here — loving you more with every year.",
      "Happy birthday, my love. 💙",
    ],
    signoff: "Forever yours,",
  },
};
