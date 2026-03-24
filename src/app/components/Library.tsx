import { useState } from "react";
import { BookOpen, Quote, ExternalLink, Sparkles, ChevronRight } from "lucide-react";
import { useTheme, themes } from "../contexts/ThemeContext";
import { motion, AnimatePresence } from "motion/react";

const FREE_BOOKS = [
  {
    title: "Meditations",
    author: "Marcus Aurelius",
    description: "Personal writings of the Roman Emperor on Stoic philosophy — resilience, discipline, and living with purpose.",
    url: "https://www.gutenberg.org/ebooks/2680",
    category: "Stoicism",
    emoji: "🏛️",
    pages: "~130 pages",
  },
  {
    title: "As a Man Thinketh",
    author: "James Allen",
    description: "A timeless guide showing how our thoughts shape our character, circumstances, and destiny.",
    url: "https://www.gutenberg.org/ebooks/4507",
    category: "Self-Mastery",
    emoji: "🧠",
    pages: "~30 pages",
  },
  {
    title: "The Art of War",
    author: "Sun Tzu",
    description: "Ancient Chinese wisdom on strategy, self-control, and winning inner battles before outer ones.",
    url: "https://www.gutenberg.org/ebooks/132",
    category: "Strategy",
    emoji: "⚔️",
    pages: "~60 pages",
  },
  {
    title: "Thus Spoke Zarathustra",
    author: "Friedrich Nietzsche",
    description: "A philosophical novel on self-overcoming, strength, and becoming who you truly are.",
    url: "https://www.gutenberg.org/ebooks/1998",
    category: "Philosophy",
    emoji: "🦅",
    pages: "~350 pages",
  },
  {
    title: "The Prophet",
    author: "Kahlil Gibran",
    description: "Poetic wisdom on love, pain, freedom, and the human spirit from one of literature's most beloved voices.",
    url: "https://www.gutenberg.org/ebooks/58585",
    category: "Wisdom",
    emoji: "🌙",
    pages: "~80 pages",
  },
  {
    title: "Walden",
    author: "Henry David Thoreau",
    description: "A reflection on simple living, nature, and the intentional life — perfect for anyone rebuilding.",
    url: "https://www.gutenberg.org/ebooks/205",
    category: "Mindfulness",
    emoji: "🌿",
    pages: "~260 pages",
  },
  {
    title: "Self-Reliance",
    author: "Ralph Waldo Emerson",
    description: "Trust yourself. This essay is a call to independence, authenticity, and inner strength.",
    url: "https://www.gutenberg.org/ebooks/16643",
    category: "Self-Reliance",
    emoji: "💪",
    pages: "~40 pages",
  },
  {
    title: "The Dhammapada",
    author: "Gautama Buddha",
    description: "Core teachings of the Buddha on the path away from suffering toward peace and clarity.",
    url: "https://www.gutenberg.org/ebooks/2017",
    category: "Buddhism",
    emoji: "☮️",
    pages: "~70 pages",
  },
];

const MOTIVATIONAL_QUOTES = [
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
    emoji: "🚀",
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    emoji: "🐢",
  },
  {
    text: "You have power over your mind, not outside events. Realize this, and you will find strength.",
    author: "Marcus Aurelius",
    emoji: "🏛️",
  },
  {
    text: "The only way out is through.",
    author: "Robert Frost",
    emoji: "🌊",
  },
  {
    text: "Every strike brings me closer to the next home run.",
    author: "Babe Ruth",
    emoji: "⚾",
  },
  {
    text: "Our greatest glory is not in never falling, but in rising every time we fall.",
    author: "Confucius",
    emoji: "✨",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    emoji: "💫",
  },
  {
    text: "The mind is everything. What you think you become.",
    author: "Gautama Buddha",
    emoji: "🧘",
  },
  {
    text: "First say to yourself what you would be; and then do what you have to do.",
    author: "Epictetus",
    emoji: "🎯",
  },
  {
    text: "You are never too old to set another goal or to dream a new dream.",
    author: "C.S. Lewis",
    emoji: "🌟",
  },
  {
    text: "Do not go where the path may lead; go instead where there is no path and leave a trail.",
    author: "Ralph Waldo Emerson",
    emoji: "🛤️",
  },
  {
    text: "He who has a why to live can bear almost any how.",
    author: "Friedrich Nietzsche",
    emoji: "🔥",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Stoicism: "bg-blue-900/30 text-blue-400 border-blue-800/40",
  "Self-Mastery": "bg-purple-900/30 text-purple-400 border-purple-800/40",
  Strategy: "bg-red-900/30 text-red-400 border-red-800/40",
  Philosophy: "bg-amber-900/30 text-amber-400 border-amber-800/40",
  Wisdom: "bg-indigo-900/30 text-indigo-400 border-indigo-800/40",
  Mindfulness: "bg-emerald-900/30 text-emerald-400 border-emerald-800/40",
  "Self-Reliance": "bg-orange-900/30 text-orange-400 border-orange-800/40",
  Buddhism: "bg-teal-900/30 text-teal-400 border-teal-800/40",
};

type Tab = "books" | "quotes";

export function Library() {
  const [activeTab, setActiveTab] = useState<Tab>("books");
  const [highlightedQuote, setHighlightedQuote] = useState<number>(
    Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)
  );
  const { theme } = useTheme();
  const themeColors = themes[theme];

  const dailyQuote = MOTIVATIONAL_QUOTES[highlightedQuote];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 space-y-6 pb-24"
    >
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl mb-1">Library</h1>
        <p className={`${themeColors.textSecondary} text-sm`}>
          Free books & daily wisdom
        </p>
      </div>

      {/* Daily Quote Card */}
      <motion.div
        key={highlightedQuote}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-emerald-900/40 via-gray-900 to-gray-900 rounded-2xl p-5 border border-emerald-800/50 relative overflow-hidden"
      >
        <div className="absolute top-3 right-3 text-2xl opacity-30">{dailyQuote.emoji}</div>
        <div className="flex items-start gap-2 mb-3">
          <Quote className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
          <p className="text-base text-gray-100 leading-relaxed italic">
            {dailyQuote.text}
          </p>
        </div>
        <p className="text-sm text-emerald-400 ml-6">— {dailyQuote.author}</p>
        <button
          onClick={() =>
            setHighlightedQuote((prev) =>
              (prev + 1) % MOTIVATIONAL_QUOTES.length
            )
          }
          className="mt-3 ml-6 flex items-center gap-1 text-xs text-gray-500 hover:text-emerald-400 transition-colors"
        >
          <Sparkles className="w-3 h-3" /> Next quote
        </button>
      </motion.div>

      {/* Tab Switcher */}
      <div className={`flex rounded-xl p-1 ${themeColors.cardBg} border ${themeColors.border}`}>
        {(["books", "quotes"] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-300 capitalize flex items-center justify-center gap-2 ${
              activeTab === tab
                ? "bg-emerald-600 text-white"
                : `${themeColors.textSecondary} hover:text-white`
            }`}
          >
            {tab === "books" ? <BookOpen className="w-4 h-4" /> : <Quote className="w-4 h-4" />}
            {tab === "books" ? "Free Books" : "Quotes"}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "books" ? (
          <motion.div
            key="books"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.25 }}
            className="space-y-3"
          >
            <p className={`text-xs ${themeColors.textSecondary} flex items-center gap-1`}>
              <ExternalLink className="w-3 h-3" /> All books link to free full-text on Project Gutenberg
            </p>
            {FREE_BOOKS.map((book, index) => (
              <motion.a
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ scale: 1.02, x: 4 }}
                href={book.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-start gap-4 ${themeColors.cardBg} rounded-xl p-4 border ${themeColors.border} hover:border-emerald-700/60 transition-all duration-300 group`}
              >
                <div className="text-3xl flex-shrink-0 mt-0.5">{book.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <h3 className="text-white font-medium text-sm">{book.title}</h3>
                    <ExternalLink className="w-3 h-3 text-gray-600 group-hover:text-emerald-400 transition-colors flex-shrink-0" />
                  </div>
                  <p className="text-xs text-emerald-400 mb-1">by {book.author} · {book.pages}</p>
                  <p className="text-xs text-gray-400 leading-relaxed mb-2">{book.description}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${CATEGORY_COLORS[book.category] ?? "bg-gray-800 text-gray-400 border-gray-700"}`}>
                    {book.category}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-emerald-400 transition-all flex-shrink-0 mt-1 group-hover:translate-x-1 duration-300" />
              </motion.a>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="quotes"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-3"
          >
            {MOTIVATIONAL_QUOTES.map((quote, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className={`${themeColors.cardBg} rounded-xl p-4 border ${themeColors.border} transition-all duration-300 relative overflow-hidden`}
              >
                <div className="absolute top-2 right-3 text-2xl opacity-20">{quote.emoji}</div>
                <Quote className="w-3 h-3 text-emerald-500 mb-2" />
                <p className="text-gray-200 text-sm italic leading-relaxed mb-2 pr-8">
                  "{quote.text}"
                </p>
                <p className="text-xs text-emerald-400">— {quote.author}</p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
