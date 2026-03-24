import { useState, useEffect } from "react";
import { Trophy, Flame, RotateCcw, Palette } from "lucide-react";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { ThemeSelector } from "./ThemeSelector";
import { useTheme, themes } from "../contexts/ThemeContext";
import { useAuth, getUserKey } from "../contexts/AuthContext";
import { motion } from "motion/react";

const AVATARS = [
  { level: 0, emoji: "🌱", name: "Seedling" },
  { level: 7, emoji: "🌿", name: "Sprout" },
  { level: 14, emoji: "🌳", name: "Sapling" },
  { level: 30, emoji: "🦋", name: "Butterfly" },
  { level: 60, emoji: "🦅", name: "Eagle" },
  { level: 90, emoji: "🔥", name: "Phoenix" },
  { level: 180, emoji: "💎", name: "Diamond" },
  { level: 365, emoji: "👑", name: "Legend" },
];

const AVATAR_COLLECTION = [
  { id: 1, emoji: "🌱", name: "Seedling", unlockAt: 0 },
  { id: 2, emoji: "🌿", name: "Sprout", unlockAt: 7 },
  { id: 3, emoji: "🌳", name: "Sapling", unlockAt: 14 },
  { id: 4, emoji: "🦋", name: "Butterfly", unlockAt: 30 },
  { id: 5, emoji: "🦅", name: "Eagle", unlockAt: 60 },
  { id: 6, emoji: "🔥", name: "Phoenix", unlockAt: 90 },
  { id: 7, emoji: "💎", name: "Diamond", unlockAt: 180 },
  { id: 8, emoji: "👑", name: "Legend", unlockAt: 365 },
  { id: 9, emoji: "🌟", name: "Star", unlockAt: 100 },
  { id: 10, emoji: "⚡", name: "Lightning", unlockAt: 120 },
  { id: 11, emoji: "🚀", name: "Rocket", unlockAt: 150 },
  { id: 12, emoji: "🌈", name: "Rainbow", unlockAt: 200 },
  { id: 13, emoji: "🎯", name: "Target", unlockAt: 250 },
  { id: 14, emoji: "🏆", name: "Champion", unlockAt: 300 },
  { id: 15, emoji: "🦸", name: "Hero", unlockAt: 500 },
];

export function Home() {
  const [streak, setStreak] = useState(0);
  const [lastCheckIn, setLastCheckIn] = useState<string | null>(null);
  const [checkInToday, setCheckInToday] = useState(false);
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(1);
  const { theme } = useTheme();
  const themeColors = themes[theme];
  const { username } = useAuth();

  useEffect(() => {
    const savedStreak = localStorage.getItem(getUserKey(username, "streak"));
    const savedLastCheckIn = localStorage.getItem(getUserKey(username, "last_checkin"));
    const savedAvatar = localStorage.getItem(getUserKey(username, "selected_avatar"));

    if (savedStreak) {
      setStreak(parseInt(savedStreak));
    }

    if (savedLastCheckIn) {
      setLastCheckIn(savedLastCheckIn);
      const today = new Date().toDateString();
      if (savedLastCheckIn === today) {
        setCheckInToday(true);
      }
    }

    if (savedAvatar) {
      setSelectedAvatar(parseInt(savedAvatar));
    }
  }, [username]);

  const handleCheckIn = () => {
    const today = new Date().toDateString();
    const newStreak = streak + 1;

    setStreak(newStreak);
    setLastCheckIn(today);
    setCheckInToday(true);

    localStorage.setItem(getUserKey(username, "streak"), newStreak.toString());
    localStorage.setItem(getUserKey(username, "last_checkin"), today);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset your streak?")) {
      setStreak(0);
      setLastCheckIn(null);
      setCheckInToday(false);
      localStorage.removeItem(getUserKey(username, "streak"));
      localStorage.removeItem(getUserKey(username, "last_checkin"));
    }
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      logout();
    }
  };

  const currentAvatar = [...AVATARS]
    .reverse()
    .find((a) => streak >= a.level) || AVATARS[0];

  const nextAvatar = AVATARS.find((a) => a.level > streak);

  const userSelectedAvatar = AVATAR_COLLECTION.find((a) => a.id === selectedAvatar);
  const displayAvatar = userSelectedAvatar && streak >= userSelectedAvatar.unlockAt 
    ? userSelectedAvatar 
    : currentAvatar;

  const progressToNext = nextAvatar
    ? ((streak - currentAvatar.level) / (nextAvatar.level - currentAvatar.level)) * 100
    : 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 space-y-6"
    >
      {/* Header with Theme Button */}
      <div className="flex items-center justify-between">
        <div className="flex-1 text-center">
          <h1 className={`text-3xl mb-2 ${themeColors.accentText}`}>REBOOT</h1>
          <p className={`${themeColors.textSecondary} text-sm`}>
            Welcome back, {username}! 👋
          </p>
        </div>
        <button
          onClick={() => setShowThemeSelector(true)}
          className={`${themeColors.cardBg} p-2 rounded-lg ${themeColors.border} border transition-all duration-300 hover:scale-110`}
        >
          <Palette className="w-5 h-5" />
        </button>
      </div>

      {/* Avatar Display */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300 }}
        className={`${themeColors.cardBg} rounded-2xl p-8 text-center space-y-4 border ${themeColors.border} transition-colors duration-500`}
      >
        <motion.div
          key={displayAvatar.emoji}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-8xl mb-4"
        >
          {displayAvatar.emoji}
        </motion.div>
        <h2 className={`text-2xl ${themeColors.accentText}`}>{displayAvatar.name}</h2>
        
        {nextAvatar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-2"
          >
            <p className={`text-sm ${themeColors.textSecondary}`}>
              Next: {nextAvatar.emoji} {nextAvatar.name}
            </p>
            <Progress value={progressToNext} className="h-2" />
            <p className={`text-xs ${themeColors.textSecondary}`}>
              {nextAvatar.level - streak} days to unlock
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Streak Counter */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300 }}
        className={`bg-gradient-to-br ${themeColors.gradient} rounded-2xl p-6 border ${themeColors.border} transition-all duration-500`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-orange-400" />
            <span className="text-lg">Current Streak</span>
          </div>
          <Trophy className="w-6 h-6 text-yellow-400" />
        </div>
        
        <motion.div
          key={streak}
          initial={{ scale: 1.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-6xl text-center mb-4"
        >
          {streak}
        </motion.div>
        <p className="text-center text-gray-300 text-sm">days strong</p>
      </motion.div>

      {/* Unlocked Avatars */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={`${themeColors.cardBg} rounded-2xl p-4 border ${themeColors.border} transition-colors duration-500`}
      >
        <h3 className={`text-sm ${themeColors.textSecondary} mb-3`}>Unlocked Avatars</h3>
        <div className="grid grid-cols-4 gap-3">
          {AVATARS.map((avatar, index) => (
            <motion.div
              key={avatar.level}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className={`text-center p-2 rounded-lg transition-all duration-300 ${
                streak >= avatar.level
                  ? themeColors.cardBg
                  : "bg-gray-950 opacity-30"
              }`}
            >
              <div className="text-3xl mb-1">{avatar.emoji}</div>
              <p className={`text-xs ${themeColors.textSecondary}`}>{avatar.level}d</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Check-in Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="space-y-2"
      >
        <Button
          onClick={handleCheckIn}
          disabled={checkInToday}
          className={`w-full h-14 ${themeColors.accent} ${themeColors.accentHover} disabled:bg-gray-700 disabled:text-gray-500 transition-all duration-300 transform hover:scale-105 active:scale-95`}
        >
          {checkInToday ? "✓ Checked in today" : "Check in for today"}
        </Button>
        
        <Button
          onClick={handleReset}
          variant="outline"
          className={`w-full ${themeColors.cardBg} border-gray-700 hover:bg-gray-800 transition-all duration-300`}
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset Streak
        </Button>
      </motion.div>

      <ThemeSelector open={showThemeSelector} onOpenChange={setShowThemeSelector} />
    </motion.div>
  );
}