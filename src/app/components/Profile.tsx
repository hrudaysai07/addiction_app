import { useState, useEffect } from "react";
import { User, Edit2, LogOut, Trophy, Crown } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { useAuth, getUserKey } from "../contexts/AuthContext";
import { useTheme, themes } from "../contexts/ThemeContext";
import { motion } from "motion/react";
import { useNavigate } from "react-router";

const AVATAR_COLLECTION = [
  { id: 1, emoji: "🌱", name: "Seedling", unlockAt: 0, rarity: "common" },
  { id: 2, emoji: "🌿", name: "Sprout", unlockAt: 7, rarity: "common" },
  { id: 3, emoji: "🌳", name: "Sapling", unlockAt: 14, rarity: "common" },
  { id: 4, emoji: "🦋", name: "Butterfly", unlockAt: 30, rarity: "rare" },
  { id: 5, emoji: "🦅", name: "Eagle", unlockAt: 60, rarity: "rare" },
  { id: 6, emoji: "🔥", name: "Phoenix", unlockAt: 90, rarity: "epic" },
  { id: 7, emoji: "💎", name: "Diamond", unlockAt: 180, rarity: "epic" },
  { id: 8, emoji: "👑", name: "Legend", unlockAt: 365, rarity: "legendary" },
  { id: 9, emoji: "🌟", name: "Star", unlockAt: 100, rarity: "epic" },
  { id: 10, emoji: "⚡", name: "Lightning", unlockAt: 120, rarity: "epic" },
  { id: 11, emoji: "🚀", name: "Rocket", unlockAt: 150, rarity: "epic" },
  { id: 12, emoji: "🌈", name: "Rainbow", unlockAt: 200, rarity: "legendary" },
  { id: 13, emoji: "🎯", name: "Target", unlockAt: 250, rarity: "legendary" },
  { id: 14, emoji: "🏆", name: "Champion", unlockAt: 300, rarity: "legendary" },
  { id: 15, emoji: "🦸", name: "Hero", unlockAt: 500, rarity: "legendary" },
];

const RARITY_COLORS = {
  common: "border-gray-600 bg-gray-800",
  rare: "border-blue-500 bg-blue-900/20",
  epic: "border-purple-500 bg-purple-900/20",
  legendary: "border-yellow-500 bg-yellow-900/20",
};

const RARITY_TEXT = {
  common: "text-gray-400",
  rare: "text-blue-400",
  epic: "text-purple-400",
  legendary: "text-yellow-400",
};

export function Profile() {
  const [streak, setStreak] = useState(0);
  const [selectedAvatar, setSelectedAvatar] = useState(1);
  const [showEditName, setShowEditName] = useState(false);
  const [newName, setNewName] = useState("");
  const { username, logout } = useAuth();
  const { theme } = useTheme();
  const themeColors = themes[theme];
  const navigate = useNavigate();

  useEffect(() => {
    const savedStreak = localStorage.getItem(getUserKey(username, "streak"));
    const savedAvatar = localStorage.getItem(getUserKey(username, "selected_avatar"));
    
    if (savedStreak) {
      setStreak(parseInt(savedStreak));
    }
    
    if (savedAvatar) {
      setSelectedAvatar(parseInt(savedAvatar));
    }
  }, [username]);

  const handleSelectAvatar = (avatarId: number) => {
    setSelectedAvatar(avatarId);
    localStorage.setItem(getUserKey(username, "selected_avatar"), avatarId.toString());
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      logout();
      navigate("/login");
    }
  };

  const unlockedAvatars = AVATAR_COLLECTION.filter(
    (avatar) => streak >= avatar.unlockAt
  );

  const lockedAvatars = AVATAR_COLLECTION.filter(
    (avatar) => streak < avatar.unlockAt
  );

  const currentAvatar = AVATAR_COLLECTION.find((a) => a.id === selectedAvatar);

  const stats = {
    totalUnlocked: unlockedAvatars.length,
    totalAvatars: AVATAR_COLLECTION.length,
    commonUnlocked: unlockedAvatars.filter((a) => a.rarity === "common").length,
    rareUnlocked: unlockedAvatars.filter((a) => a.rarity === "rare").length,
    epicUnlocked: unlockedAvatars.filter((a) => a.rarity === "epic").length,
    legendaryUnlocked: unlockedAvatars.filter((a) => a.rarity === "legendary").length,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 space-y-6 pb-24"
    >
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl mb-1">Profile</h1>
        <p className={`${themeColors.textSecondary} text-sm`}>Your identity & collection</p>
      </div>

      {/* Profile Card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className={`${themeColors.cardBg} rounded-2xl p-6 border ${themeColors.border} transition-all duration-500`}
      >
        <div className="flex items-center gap-4 mb-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="text-6xl"
          >
            {currentAvatar?.emoji}
          </motion.div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl">{username}</h2>
              <User className={`w-4 h-4 ${themeColors.textSecondary}`} />
            </div>
            <p className={`text-sm ${RARITY_TEXT[currentAvatar?.rarity || "common"]}`}>
              {currentAvatar?.name} • {currentAvatar?.rarity}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Trophy className={`w-4 h-4 ${themeColors.accentText}`} />
              <span className={`text-sm ${themeColors.textSecondary}`}>
                {streak} day streak
              </span>
            </div>
          </div>
        </div>

        <Button
          onClick={handleLogout}
          variant="outline"
          className={`w-full ${themeColors.cardBg} border-gray-700 hover:bg-red-900/20 hover:border-red-500 transition-all duration-300`}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </motion.div>

      {/* Collection Stats */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className={`${themeColors.cardBg} rounded-2xl p-4 border ${themeColors.border} transition-colors duration-500`}
      >
        <div className="flex items-center gap-2 mb-3">
          <Crown className={`w-5 h-5 ${themeColors.accentText}`} />
          <h3 className="text-lg">Collection Progress</h3>
        </div>
        
        <div className="mb-3">
          <div className="flex justify-between text-sm mb-1">
            <span className={themeColors.textSecondary}>Unlocked</span>
            <span className={themeColors.accentText}>
              {stats.totalUnlocked} / {stats.totalAvatars}
            </span>
          </div>
          <div className={`h-2 bg-gray-800 rounded-full overflow-hidden`}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(stats.totalUnlocked / stats.totalAvatars) * 100}%` }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className={`h-full bg-gradient-to-r ${themeColors.gradient}`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Common:</span>
            <span className={RARITY_TEXT.common}>{stats.commonUnlocked}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Rare:</span>
            <span className={RARITY_TEXT.rare}>{stats.rareUnlocked}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Epic:</span>
            <span className={RARITY_TEXT.epic}>{stats.epicUnlocked}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Legendary:</span>
            <span className={RARITY_TEXT.legendary}>{stats.legendaryUnlocked}</span>
          </div>
        </div>
      </motion.div>

      {/* Unlocked Avatars */}
      <div className="space-y-3">
        <h3 className={`text-lg ${themeColors.accentText}`}>
          Unlocked Avatars ({unlockedAvatars.length})
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {unlockedAvatars.map((avatar, index) => (
            <motion.button
              key={avatar.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelectAvatar(avatar.id)}
              className={`relative rounded-xl p-4 border-2 transition-all duration-300 ${
                selectedAvatar === avatar.id
                  ? `${RARITY_COLORS[avatar.rarity]} scale-105 shadow-lg`
                  : `${themeColors.cardBg} border-gray-700 hover:border-gray-500`
              }`}
            >
              {selectedAvatar === avatar.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-emerald-500 rounded-full p-1"
                >
                  <Trophy className="w-3 h-3 text-white" />
                </motion.div>
              )}
              <div className="text-4xl mb-2">{avatar.emoji}</div>
              <p className="text-xs truncate">{avatar.name}</p>
              <p className={`text-xs ${RARITY_TEXT[avatar.rarity]}`}>
                {avatar.rarity}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Locked Avatars */}
      {lockedAvatars.length > 0 && (
        <div className="space-y-3">
          <h3 className={`text-lg ${themeColors.textSecondary}`}>
            Locked Avatars ({lockedAvatars.length})
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {lockedAvatars.map((avatar, index) => (
              <motion.div
                key={avatar.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`rounded-xl p-4 border-2 border-gray-800 ${themeColors.cardBg} opacity-40 relative`}
              >
                <div className="text-4xl mb-2 grayscale">{avatar.emoji}</div>
                <p className="text-xs truncate text-gray-500">{avatar.name}</p>
                <p className={`text-xs ${RARITY_TEXT[avatar.rarity]}`}>
                  {avatar.unlockAt}d
                </p>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-gray-900/90 rounded-full p-2">
                    <span className="text-2xl">🔒</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Motivation Message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-br from-emerald-900/20 to-gray-900 rounded-xl p-4 border border-emerald-800/30"
      >
        <p className="text-sm text-gray-300 text-center">
          {lockedAvatars.length > 0
            ? `Keep going! ${lockedAvatars[0].unlockAt - streak} more days to unlock ${lockedAvatars[0].emoji} ${lockedAvatars[0].name}!`
            : "🎉 You've unlocked all avatars! You're a legend!"}
        </p>
      </motion.div>
    </motion.div>
  );
}