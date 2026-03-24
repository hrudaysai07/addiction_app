import { useState, useEffect } from "react";
import { Award, Lock, Star } from "lucide-react";
import { useTheme, themes } from "../contexts/ThemeContext";
import { useAuth, getUserKey } from "../contexts/AuthContext";
import { motion } from "motion/react";

const LEVELS = [
  { name: "Rookie", minDays: 0, maxDays: 6, color: "text-gray-400", bgColor: "bg-gray-800" },
  { name: "Noob", minDays: 7, maxDays: 13, color: "text-blue-400", bgColor: "bg-blue-900/30" },
  { name: "Explorer", minDays: 14, maxDays: 29, color: "text-green-400", bgColor: "bg-green-900/30" },
  { name: "Warrior", minDays: 30, maxDays: 59, color: "text-yellow-400", bgColor: "bg-yellow-900/30" },
  { name: "Champion", minDays: 60, maxDays: 89, color: "text-purple-400", bgColor: "bg-purple-900/30" },
  { name: "Master", minDays: 90, maxDays: 179, color: "text-orange-400", bgColor: "bg-orange-900/30" },
  { name: "Elite", minDays: 180, maxDays: 364, color: "text-pink-400", bgColor: "bg-pink-900/30" },
  { name: "Legend", minDays: 365, maxDays: Infinity, color: "text-emerald-400", bgColor: "bg-emerald-900/30" },
];

export function Levels() {
  const [streak, setStreak] = useState(0);
  const { theme } = useTheme();
  const themeColors = themes[theme];
  const { username } = useAuth();

  useEffect(() => {
    const savedStreak = localStorage.getItem(getUserKey(username, "streak"));
    if (savedStreak) {
      setStreak(parseInt(savedStreak));
    }
  }, [username]);

  const currentLevel = LEVELS.find(
    (level) => streak >= level.minDays && streak <= level.maxDays
  ) || LEVELS[0];

  const currentLevelIndex = LEVELS.indexOf(currentLevel);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 space-y-6"
    >
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl mb-1">Level Progression</h1>
        <p className={`${themeColors.textSecondary} text-sm`}>Rise through the ranks</p>
      </div>

      {/* Current Level Card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300 }}
        className={`${currentLevel.bgColor} rounded-2xl p-6 border-2 ${themeColors.border} transition-all duration-500`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Award className={`w-8 h-8 ${currentLevel.color}`} />
            <div>
              <h2 className={`text-2xl ${currentLevel.color}`}>
                {currentLevel.name}
              </h2>
              <p className="text-sm text-gray-400">{streak} days</p>
            </div>
          </div>
          <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
        </div>

        {currentLevel.maxDays !== Infinity && (
          <div className="bg-gray-900 rounded-lg p-3 text-sm">
            <p className="text-gray-400">
              Next level in{" "}
              <span className="text-emerald-400">
                {currentLevel.maxDays - streak + 1}
              </span>{" "}
              days
            </p>
          </div>
        )}
      </motion.div>

      {/* All Levels */}
      <div className="space-y-3">
        <h3 className={`text-sm ${themeColors.textSecondary}`}>All Levels</h3>
        {LEVELS.map((level, index) => {
          const isUnlocked = streak >= level.minDays;
          const isCurrent = level === currentLevel;

          return (
            <motion.div
              key={level.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 5 }}
              className={`${
                isUnlocked ? level.bgColor : themeColors.cardBg
              } rounded-xl p-4 border ${
                isCurrent ? themeColors.border : "border-gray-800"
              } transition-all duration-300`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full ${
                      isUnlocked ? level.bgColor : "bg-gray-800"
                    } flex items-center justify-center`}
                  >
                    {isUnlocked ? (
                      <Award className={`w-5 h-5 ${level.color}`} />
                    ) : (
                      <Lock className="w-5 h-5 text-gray-600" />
                    )}
                  </div>
                  <div>
                    <h3
                      className={`${
                        isUnlocked ? level.color : "text-gray-600"
                      }`}
                    >
                      {level.name}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {level.minDays}
                      {level.maxDays !== Infinity ? `-${level.maxDays}` : "+"}{" "}
                      days
                    </p>
                  </div>
                </div>

                {isCurrent && (
                  <span className="bg-emerald-600 text-white text-xs px-3 py-1 rounded-full">
                    Current
                  </span>
                )}

                {isUnlocked && !isCurrent && (
                  <span className="text-emerald-400 text-xl">✓</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}