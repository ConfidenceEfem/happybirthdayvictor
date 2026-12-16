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
    "TO MY FAVOURITE PLOT TWIST ❤️",

"Happy Birthday, Munchkinnn!!!! 😝😝❤️",

"If someone had told me during that JAMB lesson almost three years ago that I'd eventually be writing a birthday letter to you as my boyfriend, I probably would have laughed and told them to keep dreaming 😂",

"Funny how life works, isn't it?",

"I remember when I first saw you. I saw this fine human from afar, I kept asking who is this, is he in my department, stuffs like that. You probably had no idea, but I had a little crush on you then.I honestly don't even know how we started talking,but we did. And omoooo....... ",

"But of course, things weren't that straightforward. I genuinely thought you were dating someone, and because I wasn't about to cross any boundaries, I decided to keep my feelings to myself and admire you from a distance.",

"We finished lesson, everybody went their separate ways, and to be honest I never really thought of you again until we met again at my bus stop. I'm very sure you don't know how much I was trying to contain my happiness that day 😂😂",
"But I was so happy to see you. We exchanged contacts and we kept talking. We got quite close. Very close actually.",

"And because I kept asking of your brother, you thought I liked your brother! Imagine the two of us going about our lives with completely different versions of what was happening. 😂",

"I thought you were taken, you thought I was interested in your brother, and somehow, we both managed to miss what was right in front of us.",

"Looking back now, it's actually hilarious.",

"We continued talking, sharing conversations and getting comfortable with each other. Then life happened, and we eventually went months without speaking. I honestly didn't know that we'd find our way back to each other the way we did.",

"Then came that random text from you after all that silence. I remember being surprised.",

"And somehow, one conversation became another, and another. We started clearing up old misunderstandings, revisiting things we had gotten wrong, and discovering that the feelings we thought had become history were perhaps never completely gone.",

"Who would have thought?",

"After almost three years, after all the assumptions, the silence, the missed signals and the misunderstanding involving your brother, here we are.",

"And then you finally asked me out, and I said YES.",

"Honestly, love, I think that's one of the sweetest plot twists life has given me.",

"I know we're still at the beginning of this relationship, and there's so much we are yet to experience together. I never still chop your food 😂😂. But I love that our story has a history. I love that there's a version of us from years ago that had absolutely no idea what the future had in store.",

"I love that I get to discover new sides of you while still appreciating the person I've known for years.",

"I love your playful side, your soft side, and even that stupid sarcasm of yours. Although, sometimes I genuinely wonder where you get the audacity. 😂",

"And I know you can be reserved and sometimes you take things literally, but I hope you always feel comfortable being yourself around me. You don't have to have everything figured out or always have the right words. I want us to keep learning each other, understanding each other and creating a space where we can both be ourselves.",

"On your birthday, I wish you everything beautiful that life has to offer.",

"I wish you good health, peace of mind, genuine happiness, success in everything you set your heart on, answered prayers and opportunities that take you further than you've imagined.",

"I hope this new age brings you closer to your dreams. I hope you never lose the beautiful parts of yourself, and I hope you always have reasons to be proud of the person you're becoming.",

"Thank you for being you. Thank you for finding your way back into my life. And thank you for giving a girl who once had a crush on you a reason to write all these words today.",

"If there's anything our story has taught me, it's that sometimes, things don't happen when or how we expect them to. Sometimes, people misunderstand each other, timing gets in the way, and life takes the longer route.",

"But I'm glad we got here.",

"I don't know exactly what every chapter ahead of us will look like, but I'm genuinely excited about the memories we'll create and the experiences we'll share.",

"Happy Birthday, my Munchkin.",

"I know that this isn't much. It's mostly because I'm broke sha 🤧. But this letter is a reminder of how special you are to me. ",

"From the girl who once admired you quietly during JAMB lessons, to the girl who now gets to call you babe. ❤️",

"I hope you always remember that you're special to me.",
    ],
    signoff: "With Love,",
  },
};
