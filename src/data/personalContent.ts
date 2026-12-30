/* ════════════════════════════════════════════════════════════════════
   EVERYTHING YOU MIGHT WANT TO CHANGE IS IN THIS ONE FILE.

   - Change the words between the "quotes" and save.
   - To use a " inside a sentence, write \" instead.
   - To add an item to a list, copy a whole { ... }, block and edit it.
   - Lines marked CHECK were drafted for you. Keep them only if they are true.
   ════════════════════════════════════════════════════════════════════ */

import type { DateIdea, LoveReason, OpenWhen, Photo } from "../types";

export const names = {
  her: "Navya",
  from: "Ayush",
};

/* ── 1. The first screen ─────────────────────────────────────────── */

export const opening = {
  greeting: "Hey Navya...",
  line1: "I made a little something for you.",
  line2:
    "Not because I have all the right words, but because sometimes I wish I could show you how much you mean to me.",
  button: "Open this little universe ✨",
};

/* ── 2. The title she sees after opening it ──────────────────────── */

export const welcome = {
  title: "A Little Universe for Navya",
  subtitle: "From class 9 in 2019 to all the memories that brought us here — a little universe for you, Navya.",
  note:
    "We have known each other since 2019, since class 9. We became us on 15 February 2020, when I proposed to you. We are now in our seventh year of this story. I know words cannot undo hurt, but I wanted to gather some memories, say sorry honestly, and remind you how much you have meant to me.",
  createdBy: "Ayush & Navya — made for each other ❤️",
};

/* ── 3. Photo scrapbook ──────────────────────────────────────────────
   Pictures live in src/assets/photos and are matched by name:
   the entry with id "photo-1" uses photo-1.jpg (or .png / .webp).
   Easiest way: run `npm run dev` and press "Add photo" on the page.

   title   = a few words, handwritten under the picture
   caption = what you remember about it (shown in full when she taps)
   date    = optional. Leave it as "" to hide it.
   shape   = "wide" or "tall"                                          */

export const scrapbook = {
  title: "A little gallery of the girl who still makes my world softer.",
  hint: "A little memory book: tap any photo to open it, then use the arrows to move through our pictures. ❤️",
  photos: [
    { id: "photo-1", shape: "tall", title: "Our first picture — 14 February 2020.", caption: "We had known each other since 2019, back in class 9. This was our first picture together. The very next day, 15 February 2020, I proposed to you. I still hold this beginning close; it is the first page of a story that became so important to me.", date: "14–15 February 2020" },
    { id: "photo-2", shape: "tall", title: "The latest picture of us.", caption: "This is the latest picture I have of us, from about two years ago. I miss being able to make memories beside you. You look beautiful here, but what I treasure most is that this is a moment we shared.", date: "A memory I still hold close" },
    { id: "photo-3", shape: "tall", title: "A little blue, a lot of beautiful.", caption: "The blue dress, the flowers around you, and that calm little smile — everything in this picture feels so lovely. You have a way of making even an ordinary corner feel like a beautiful place.", date: "" },
    { id: "photo-4", shape: "tall", title: "A whole sunshine in red.", caption: "You look so graceful here. The red outfit is stunning, but it is your quiet confidence that makes this picture stand out. I hope you always see yourself with the same admiration I see you with.", date: "" },
    { id: "photo-5", shape: "tall", title: "A moment under the trees.", caption: "There is something so dreamy about this one — the lights, the trees, and you looking completely at ease. Your smile has a warmth that no camera can fully capture.", date: "" },
    { id: "photo-6", shape: "tall", title: "Red looks like it was made for you.", caption: "You carry this look with so much charm. I love how expressive and full of life you are; even a photograph seems to hold a little of your energy.", date: "" },
    { id: "photo-7", shape: "tall", title: "Soft florals, softer smile.", caption: "The delicate flowers on your outfit suit you so perfectly. You look lovely, but it is that playful, candid expression that makes this picture feel especially you.", date: "" },
    { id: "photo-8", shape: "tall", title: "Golden-hour kind of pretty.", caption: "The warm light makes this feel like a tiny movie scene. You look elegant and peaceful, and I hope you know how effortlessly beautiful you are even in the quietest moments.", date: "" },
    { id: "photo-9", shape: "tall", title: "A little sparkle, a lot of charm.", caption: "Those glasses, that outfit, and your confident little smile — such a lovely combination. You have your own style, and you wear it in a way nobody else could.", date: "" },
    { id: "photo-10", shape: "tall", title: "Elegance in every little detail.", caption: "The embroidery, the deep blue, and the way you stand — everything is so graceful. You look beautiful without even trying, and that is one of the things I adore about you.", date: "" },
    { id: "photo-11", shape: "tall", title: "One more favourite in blue.", caption: "A different pose, the same lovely presence. I hope you never doubt how special you are. You deserve to feel appreciated in the little everyday moments, not only on dressed-up days.", date: "" },
    { id: "photo-12", shape: "tall", title: "That playful little moment.", caption: "This picture makes me smile. You look so cute and full of personality, and I wish I could have been there to laugh with you in that moment.", date: "" },
  ] satisfies Photo[] as Photo[],
};

/* ── 4. The garden (one flower for each reason) ──────────────────── */

export const garden = {
  title: "Little things about you that make you, YOU.",
  hint: "Tap each flower to let it bloom and reveal a little reason I appreciate you. 🌷",
  reasons: [
    { title: "Your smile.", note: "The real one, that arrives before you notice it." }, // CHECK
    { title: "Your laugh.", note: "I would know it anywhere." }, // CHECK
    { title: "The little details you notice.", note: "You see what other people walk past." }, // CHECK
    { title: "Your kindness.", note: "Especially the kind nobody is watching for." }, // CHECK
    { title: "The way you make ordinary moments feel special.", note: "Nothing has to be happening." }, // CHECK
    { title: "The way you are unapologetically yourself.", note: "Please never shrink any of it." }, // CHECK
    { title: "The little things I sometimes forget to say out loud.", note: "I notice them. I should say so more." }, // CHECK
    { title: "The way you care about people.", note: "It shows in small things." }, // CHECK
    { title: "Your strength.", note: "The quiet kind counts too." }, // CHECK
    { title: "The way you see the world.", note: "I like it better from where you stand." }, // CHECK
    { title: "Your honesty.", note: "Even when it is hard to say." }, // CHECK
    { title: "Simply your presence.", note: "You don't have to do anything at all." }, // CHECK
  ] satisfies LoveReason[] as LoveReason[],
};

/* ── 5. The letter ───────────────────────────────────────────────────
   Each line in "quotes" is one paragraph. Make this one yours: she will
   feel the difference between a general sorry and a specific one.      */

export const letter = {
  title: "Things I wish I could say a little better.",
  hint: "Tap the sealed envelope to open the letter. You can fold it away whenever you like.",
  greeting: "Dear Navya,",
  paragraphs: [
    "I have been trying to find the right words, but I know that words alone cannot repair what has been hurt. Still, I wanted to write to you honestly.",
    "Navya, I'm sorry for the things I did wrong and for the hurt I caused. I won't make excuses for my choices or ask you to carry the responsibility for them.",
    "You deserved more care, patience and understanding from me. If I made you feel unheard, unimportant, or anything less than respected, I am truly sorry.",
    "It has been about two years since I last saw you in person. I miss you, and I miss the simple possibility of making new memories together. But I know missing you does not erase the things I need to take responsibility for.",
    "Sometimes I think about the distance between us and wonder how different things might have felt if I had known how hard these years apart would become. If I had known that one day we might be this far away from each other, I would have wished we could have found a way for you to pursue your MBBS without so much distance between us. I know your dreams and your future matter, and I would never want to take those away from you. It has already been three years in Russia, with three more still ahead. I know those days can feel incredibly long and difficult, and I wish I could make even a small part of that loneliness easier. Sometimes it feels like the days there barely move, while my own college years passed before I even realised it. I wish I could have been beside you through more of those ordinary days — to listen when things felt heavy, celebrate your little wins, and remind you that you were not alone. I cannot turn back time or change the distance we have lived with, but I want you to know that I have thought about it, and I miss the time we could have shared." ,
    "We have known each other since 2019, from class 9, and I will always remember 15 February 2020 — the day I proposed to you and we began our relationship. We are now in our seventh year together. I miss those late-night calls, your love and care, our shed and coaching memories, and the times we shared in Lucknow and Kota. I especially treasure our two days together in Varanasi in 2024 and again in 2025. Those moments were so good to me, and I still carry them with me.",
    "I made this little universe for you because I wanted to put some of those memories and the appreciation I should have expressed more often in one place. I miss you — not only the big moments, but the late-night conversations, your care, the familiar routines, and the feeling of having you close.",
    "I am not asking you to forget what happened, to forgive me before you are ready, or to reply just because I made this. You do not owe me any of those things.",
    "I have never imagined anyone in your place, and I do not see myself trying to replace what you mean to me. I still hope we might find our way back to something kinder, but I know hope does not give me a claim over your decision. I will respect your space and accept the choice you make. If you ever choose to give us another chance, I want to earn trust slowly through consistent actions — listening better, taking responsibility, and showing care in ways you can actually feel.",
    "Whatever you choose, I hope you know that you are worthy of gentleness, happiness and a love that makes you feel safe and valued.",
    "Take your time. You do not have to reply or decide anything because of this page. I hope you choose what feels right and peaceful for you. Whatever you decide, thank you for the years, the memories, and the love you gave me. I made this with care, Ayush.",
  ],
  signOff: "With love,",
  signature: "Ayush ❤️",
};

/* ── 6. Open when... ─────────────────────────────────────────────────
   icon can be: rain, moon, smile, sleep, cloud, anchor, sun, flower    */

export const openWhen = {
  title: "For whenever you need a little something.",
  hint: "Tap any envelope to open its little note. Close it and choose another whenever you like — there is no order or rush.",
  // CHECK: all eight messages below are drafts for you to make your own.
  letters: [
    {
      icon: "rain",
      label: "Open when you're sad.",
      message: [
        "You don't have to cheer up for anyone, including me.",
        "Be sad for as long as it takes. Drink some water, wrap yourself in something warm, and let today be a small day.",
        "Whatever it is, it makes sense that you feel it.",
      ],
    },
    {
      icon: "moon",
      label: "Open when you miss me.",
      message: [
        "Somewhere under the same moon, there's a good chance I'm thinking of you too.",
        "If you feel like calling, I'd love to hear your voice. And if you'd rather just sit with this for a while, that's perfectly alright.",
      ],
    },
    {
      icon: "smile",
      label: "Open when you need a smile.",
      message: [
        "A very small assignment: think of the silliest face you know how to make. Now make it, properly, while nobody is looking.",
        "If the corner of your mouth moved even a little, this envelope has done its job.",
      ],
    },
    {
      icon: "sleep",
      label: "Open when you cannot sleep.",
      message: [
        "Nothing needs solving tonight. Tomorrow can hold it.",
        "Breathe in slowly. Let your shoulders drop. Breathe out for a little longer than you breathed in.",
        "Even just resting with your eyes closed is enough. Goodnight, Navya.",
      ],
    },
    {
      icon: "cloud",
      label: "Open when you're feeling low.",
      message: [
        "A heavy day isn't a verdict on you. It's just a heavy day.",
        "You don't need to be impressive right now. Do one small kind thing for yourself, and let that be plenty.",
        "And if it stays heavy, please let someone you trust sit with you in it. You don't have to carry it by yourself.",
      ],
    },
    {
      icon: "anchor",
      label: "Open when you need reassurance.",
      message: [
        "You are not too much. Your feelings are not an inconvenience.",
        "You never have to earn being treated gently, or explain why you need it.",
        "You matter to me, on the easy days and on the complicated ones.",
      ],
    },
    {
      icon: "sun",
      label: "Open when you're happy.",
      message: [
        "Good. Stay in it for a minute longer than you normally would.",
        "Notice where you are, what the light is doing, who is nearby. Keep a little of it in your pocket.",
        "You being happy is a lovely thing all on its own.",
      ],
    },
    {
      icon: "flower",
      label: "Open when you just want to feel appreciated.",
      message: [
        "Thank you for the things you do that nobody claps for.",
        "Thank you for your patience, your warmth, and the thought you put into people.",
        "I see more of it than I say. I'm working on saying it.",
      ],
    },
  ] satisfies OpenWhen[] as OpenWhen[],
};

/* ── 7. Little things we could do together ───────────────────────────
   scene picks the drawing: sunset, movie, walk, explore, food, songs,
   pictures, stars                                                      */

export const dateIdeas = {
  title: "Some little moments I'd love to share with you.",
  hint: "Tap a card to turn it around and read the note. These are little dreams, not expectations — we can choose together, if you ever want to. ❤️",
  ideas: [
    { scene: "sunset", title: "Our Varanasi days", note: "Those two days together in Varanasi in 2024 and again in 2025 are memories I keep close. The ghats, the streets, the time together — I still smile thinking about them." },
    { scene: "movie", title: "Our late-night calls", note: "I miss those late-night calls — talking about everything and nothing, hearing your voice, and wishing the night would last a little longer." },
    { scene: "walk", title: "Shed and coaching memories", note: "I still remember our shed and coaching days — the little conversations, familiar places, and ordinary moments that became precious because you were part of them." },
    { scene: "explore", title: "Lucknow memories", note: "Our Lucknow memories have their own place in my heart. Every city we explored together became more than a place; it became part of our story." },
    { scene: "food", title: "Kota days", note: "I miss our Kota memories too — the routines, the little adventures, and the feeling that even a normal day could turn into a story worth remembering." },
    { scene: "songs", title: "Your love and care", note: "I miss the way you cared for me, checked on me, and made me feel loved in the smallest ways. I should have appreciated that care more openly." },
    { scene: "pictures", title: "Taking silly pictures", note: "The blurry ones are usually the best ones." },
    { scene: "stars", title: "Stargazing", note: "Lying on our backs, making up constellations." },
  ] satisfies DateIdea[] as DateIdea[],
};

/* ── 8. The stars ────────────────────────────────────────────────────
   Keep exactly 12: together the stars draw a letter N.                 */

export const stars = {
  title: "A few stars with your name on them.",
  hint: "Tap any glowing star to reveal a little message. Find them all to see the constellation. ✨",
  messages: [
    "You're appreciated more than you know.",
    "Your smile deserves its own constellation.",
    "Never forget how special you are.",
    "Even ordinary days feel a little more beautiful with you in them.",
    "You are allowed to take up space.",
    "The world is softer in the places you've been.",
    "You don't have to be perfect to be adored.",
    "Your feelings always deserve room.",
    "There is only one you, and that's the lovely part.",
    "I hope today is gentle with you.",
    "You make people feel at home.",
    "Someone made a whole sky because of you.",
  ],
  allFound: "That's all of them. Look closely, it's an N.",
};

/* ── 9. The ending ───────────────────────────────────────────────── */

export const ending = {
  title: "And one last thing, Navya...",
  lines: [
    "Thank you for being part of my life since 2019, from class 9 to the day I proposed on 15 February 2020, and through all the years and places since then — our shed, coaching, Lucknow, Kota, and those two days in Varanasi in both 2024 and 2025. I miss our late-night calls, your love and care, and the comfort of sharing life with you.",
    "I'm sorry for the ways I hurt you. I know I have to show change through actions, not just say it.",
    "I never imagined anyone taking your place in my heart, and I cannot picture wanting someone else to be you. I hope there may still be a future for us, but that decision is yours. I will respect your choice and give you the space you need. I will keep hoping, quietly, that one day we can make gentler memories — without asking you to promise me anything.",
  ],
  signOff: "With love,",
  signature: "Ayush ❤️",
};

/* ── Menu and music ──────────────────────────────────────────────────
   To use your own song, put one audio file in src/assets/music.
   Without one, the site plays its own soft, slow piano.                */

export const menu = [
  { id: "welcome", label: "The beginning" },
  { id: "scrapbook", label: "Our little world" },
  { id: "garden", label: "The garden" },
  { id: "letter", label: "The letter" },
  { id: "open-when", label: "Open when..." },
  { id: "together", label: "Little moments" },
  { id: "stars", label: "Your stars" },
  { id: "ending", label: "One last thing" },
];

export const music = {
  label: "Tap to turn on music for a better experience 🎵",
  startingVolume: 0.5, // 0 is silent, 1 is loudest
};
