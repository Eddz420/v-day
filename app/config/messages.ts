// ================================
// EDIT ALL YOUR TEXT HERE
// ================================
// This is the central place to edit all text in your Valentine website

export const valentineConfig = {
  // ================================
  // INTERMEDIATE SLIDES
  // ================================
  // Add as many slides as you want before the Valentine question
  // Each slide will appear in order
  // To add more slides, just copy the format below
  // Each slide can have EITHER buttonText OR heartButtonText
  // - buttonText: creates a regular button with text (e.g., "Continue", "Next", etc.)
  // - heartButtonText: creates a large animated emoji button (e.g., "💕", "💖", "💞")
  //
  // Examples:
  // { message: "Hello", buttonText: "Continue" }           ← Regular button
  // { message: "I love you", heartButtonText: "💕" }       ← Animated heart emoji
  slides: [
    {
      message: "Hi goofball !",
      heartButtonText: "😚❤️",
    },
    {
      message: `You probably already know what this is…
136 and all that.`,
      heartButtonText: "💞🧠",
    },
    {
      message: `I thought i'd make this website to ask you a very simple question.`,
      heartButtonText: "💞🥰",
    },
    {
      message: `So here I am, with a heart full of love,
praying this is just the beginning of our story.`,
      heartButtonText: "❤️❤️❤️",
    },
  ],

  // Valentine Question
  question: {
    text: "Marianna … will you be my Valentine?",
    buttonText: "YES! 💕",
  },

  // ================================
  // CENTER HEART TEXT
  // ================================
  // This text appears in the large heart in the center of the screen at the end
  centerHeartText: "I love you.\nIn this life.\nAnd after.",

  // ================================
  // GIF POPUP MESSAGES
  // ================================
  // These appear when she clicks the orbiting GIFs
gifMessages: [
  {
    id: 1,
    title: "Our Shows",
    text: "I love when we watch our shows together, laughing, crying, and just feeling each other's presence in a way that makes everything else fade away.",
  },

  {
    id: 2,
    title: "Flashbanged",
    text: "I knew you were this amazing person before talking to you, but getting to know you and getting closer to you i was astonished by how perfect you really are.",
  },
  {
    id: 3,
    title: "Stayed",
    text: "We’ve had moments where we were emotional and vulnerable and instead of pulling away, i felt i could stay and let myself be in that state, and that’s when I knew what we have is real, safe and something rare.",
  },
  {
    id: 4,
    title: "This Moment",
    text: "I don’t know what the future holds, but I know that what we have right now is so precious to me and I’m so grateful for it.",
  },

  {
    id: 5,
    title: "Sniper",
    text: "barrel rolled, held breath and sniped me down, i still to this second keep falling in love with you.",
  },
  {
    id: 6,
    title: "Come Here 🫂",
    text: "You're my home, having you in my arms is all i would ever want 💞. Know that i will always be here for you no matter what ❤️",
  },
  {
    id: 7,
    title: "Lovely You Are",
    text: "Radiant and lovely you are, adorable and precious indeed; fortunate beyond words am I, for the Force itself must have sent you to me, hmm.",
  },
],


  // ================================
  // GIF/VIDEO URLS
  // ================================
  // You can use either image URLs or local video files (.mp4, .webm, .mov)
  // Videos will play automatically on loop like GIFs with no controls
  // Place video files in the public/ folder and reference them with /filename.mp4
  gifUrls: [
    "/catflix.mp4",
    "/cat-flashbang.mp4",
    "/cat-sad.mp4",
    "/cat-wait-waiting-cat.mp4",
    "/galinha-chicken.mp4",
    "/monkey-hug.mp4",
    "/yoda.mp4",
  ],
};
