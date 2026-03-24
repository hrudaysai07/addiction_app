import { BookOpen, ExternalLink, Globe } from "lucide-react";
import { useTheme, themes } from "../contexts/ThemeContext";
import { motion } from "motion/react";

const BLOGS = [
  {
    title: "Understanding Addiction Recovery",
    description: "Learn about the science behind addiction and recovery",
    url: "https://www.samhsa.gov/find-help/recovery",
    category: "Recovery Basics",
  },
  {
    title: "Building Healthy Habits",
    description: "Strategies to create lasting positive change",
    url: "https://www.healthline.com/health/how-to-break-a-habit",
    category: "Habits",
  },
  {
    title: "Mindfulness and Recovery",
    description: "Using meditation and mindfulness in your journey",
    url: "https://www.mindful.org/meditation-for-addiction/",
    category: "Mindfulness",
  },
  {
    title: "Dealing with Triggers",
    description: "Identify and manage common triggers",
    url: "https://www.psychologytoday.com/us/basics/addiction",
    category: "Coping",
  },
  {
    title: "Support and Community",
    description: "The importance of connection in recovery",
    url: "https://www.supportgroups.com/",
    category: "Support",
  },
];

const BOOKS = [
  {
    title: "Bhagavad Gita",
    author: "Sage Vyasa",
    description: "Ancient wisdom on duty, purpose, and self-mastery",
    url: "https://www.holy-bhagavad-gita.org/",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    description: "Build better habits and break bad ones",
    url: "https://jamesclear.com/atomic-habits",
  },
  {
    title: "The Power of Habit",
    author: "Charles Duhigg",
    description: "Why we do what we do in life and business",
    url: "https://charlesduhigg.com/the-power-of-habit/",
  },
  {
    title: "Can't Hurt Me",
    author: "David Goggins",
    description: "Master your mind and defy the odds",
    url: "https://davidgoggins.com/book/",
  },
  {
    title: "The Compound Effect",
    author: "Darren Hardy",
    description: "Jumpstart your income, life, and success",
    url: "https://www.darrenhardy.com/the-compound-effect/",
  },
  {
    title: "Man's Search for Meaning",
    author: "Viktor Frankl",
    description: "Finding purpose in the midst of suffering",
    url: "https://www.viktorfranklinstituut.nl/en/books/",
  },
];

const GITA_QUOTES = [
  {
    text: "You have the right to work, but never to the fruit of work.",
    reference: "Chapter 2, Verse 47",
  },
  {
    text: "The mind is restless and difficult to restrain, but it is subdued by practice.",
    reference: "Chapter 6, Verse 35",
  },
  {
    text: "When meditation is mastered, the mind is unwavering like the flame of a lamp in a windless place.",
    reference: "Chapter 6, Verse 19",
  },
  {
    text: "Set thy heart upon thy work, but never on its reward.",
    reference: "Chapter 2, Verse 47",
  },
];

export function Resources() {
  const { theme } = useTheme();
  const themeColors = themes[theme];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 space-y-6 pb-24"
    >
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl mb-1">Resources</h1>
        <p className={`${themeColors.textSecondary} text-sm`}>Learn and grow stronger</p>
      </div>

      {/* Blogs Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 mb-4">
          <Globe className={`w-5 h-5 ${themeColors.accentText}`} />
          <h2 className="text-lg">Helpful Articles & Blogs</h2>
        </div>

        {BLOGS.map((blog, index) => (
          <motion.a
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            href={blog.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`block ${themeColors.cardBg} rounded-xl p-4 border ${themeColors.border} hover:border-${theme === 'dark' ? 'emerald' : 'current'}-600 transition-all duration-300`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-white">{blog.title}</h3>
                  <ExternalLink className="w-4 h-4 text-gray-500" />
                </div>
                <p className="text-sm text-gray-400 mb-2">
                  {blog.description}
                </p>
                <span className="text-xs px-2 py-1 rounded-full bg-emerald-900/30 text-emerald-400">
                  {blog.category}
                </span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Books Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className={`w-5 h-5 ${themeColors.accentText}`} />
          <h2 className="text-lg">Recommended Books</h2>
        </div>

        {BOOKS.map((book, index) => (
          <motion.a
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            href={book.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`block ${themeColors.cardBg} rounded-xl p-4 border ${themeColors.border} hover:border-${theme === 'dark' ? 'emerald' : 'current'}-600 transition-all duration-300`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-white">{book.title}</h3>
                  <ExternalLink className="w-4 h-4 text-gray-500" />
                </div>
                <p className="text-sm text-emerald-400 mb-1">
                  by {book.author}
                </p>
                <p className="text-sm text-gray-400">{book.description}</p>
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Motivational Quote */}
      <div className="bg-gradient-to-br from-emerald-900/30 to-gray-900 rounded-2xl p-6 border border-emerald-800">
        <p className="text-lg text-center mb-2">
          "The only impossible journey is the one you never begin."
        </p>
        <p className="text-sm text-gray-400 text-center">- Tony Robbins</p>
      </div>

      {/* Bhagavad Gita Quotes */}
      <div className="space-y-3">
        <h2 className={`text-lg ${themeColors.accentText}`}>Wisdom from Bhagavad Gita</h2>
        {GITA_QUOTES.map((quote, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-orange-900/20 to-gray-900 rounded-xl p-4 border border-orange-800/30 transition-all duration-300"
          >
            <p className="text-gray-200 mb-2 italic">"{quote.text}"</p>
            <p className="text-xs text-orange-400">— {quote.reference}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}