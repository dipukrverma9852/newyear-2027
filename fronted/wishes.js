// Default wish cards — detail page ke liye
const DEFAULT_WISHES = [
  {
    id: 'dream-big',
    emoji: '🚀',
    title: 'Dream Big',
    short: 'May your dreams take flight and reach heights you never imagined.',
    full: 'May your dreams take flight and reach heights you never imagined. Every goal you set this year will be crushed with passion and determination. Keep pushing boundaries, keep believing in yourself, and watch how 2027 unfolds into something magical. The sky is not the limit — it is just the beginning.'
  },
  {
    id: 'love-laughter',
    emoji: '❤️',
    title: 'Love & Laughter',
    short: 'Fill your days with love, laughter, and the company of great people.',
    full: 'Fill your days with love, laughter, and the company of great people. May every morning greet you with a smile and every evening end with warm memories. Surround yourself with those who lift you up, and let love be the compass of your journey through 2027.'
  },
  {
    id: 'achieve-goals',
    emoji: '🎯',
    title: 'Achieve Goals',
    short: 'Every goal you set this year will be crushed with passion and determination.',
    full: 'Every goal you set this year will be crushed with passion and determination. Break big dreams into small steps, stay consistent, and never give up. 2027 is your year of action — your year to turn plans into reality and dreams into achievements.'
  },
  {
    id: 'peace-health',
    emoji: '🌿',
    title: 'Peace & Health',
    short: 'Wishing you a year of good health, inner peace, and balance in all things.',
    full: 'Wishing you a year of good health, inner peace, and balance in all things. Take care of your body, nurture your mind, and protect your peace. May 2027 bring you calm mornings, restful nights, and a heart that is always at ease.'
  },
  {
    id: 'inspiration',
    emoji: '💡',
    title: 'Inspiration',
    short: 'May creativity flow and new ideas light your path throughout 2027.',
    full: 'May creativity flow and new ideas light your path throughout 2027. Let curiosity guide you, let passion drive you, and let inspiration find you in the most unexpected places. This year, create something that truly matters.'
  },
  {
    id: 'surprises',
    emoji: '🎁',
    title: 'Surprises',
    short: "Here's to unexpected blessings and delightful surprises around every corner.",
    full: "Here's to unexpected blessings and delightful surprises around every corner. May 2027 surprise you with wonderful opportunities, kind strangers, and moments that make your heart leap with joy. Stay open, stay grateful, and let life amaze you."
  }
];

function getDefaultWishes() {
  return DEFAULT_WISHES;
}

function getWishById(id) {
  return DEFAULT_WISHES.find((w) => w.id === id);
}