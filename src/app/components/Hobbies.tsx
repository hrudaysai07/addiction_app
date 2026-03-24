import { useState, useEffect } from "react";
import { Plus, X, TrendingUp, CheckCircle2, Clock, Calendar, Trash2, Heart, BookOpen } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { format } from "date-fns";
import { useTheme, themes } from "../contexts/ThemeContext";
import { useAuth, getUserKey } from "../contexts/AuthContext";
import { motion, AnimatePresence } from "motion/react";

// ── Types ────────────────────────────────────────────────────────────────────

type Hobby = {
  id: string;
  name: string;
  completions: number;
  emoji: string;
  lastCompletedDate?: string; // "YYYY-MM-DD"
};

type DiaryEntry = {
  id: string;
  date: string;
  content: string;
  type: "broke" | "restart" | "general";
};

type Tab = "hobbies" | "diary";

// ── Helpers ──────────────────────────────────────────────────────────────────

const HOBBY_EMOJIS = ["🎨", "📚", "🏃", "🎵", "🧘", "🎮", "🍳", "✍️", "🏋️", "🎸"];

function todayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function isCompletedToday(hobby: Hobby): boolean {
  return hobby.lastCompletedDate === todayString();
}

function getEntryTypeColor(type: DiaryEntry["type"]) {
  switch (type) {
    case "broke":   return "bg-red-900/30 border-red-700";
    case "restart": return "bg-emerald-900/30 border-emerald-700";
    default:        return "bg-gray-900 border-gray-800";
  }
}

function getEntryTypeLabel(type: DiaryEntry["type"]) {
  switch (type) {
    case "broke":   return "Setback";
    case "restart": return "Fresh Start";
    default:        return "Journal";
  }
}

// ── Component ────────────────────────────────────────────────────────────────

export function Hobbies() {
  const [activeTab, setActiveTab] = useState<Tab>("hobbies");

  // Hobbies state
  const [hobbies, setHobbies] = useState<Hobby[]>([]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newHobbyName, setNewHobbyName] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState(HOBBY_EMOJIS[0]);

  // Diary state
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [showDiaryDialog, setShowDiaryDialog] = useState(false);
  const [newEntry, setNewEntry] = useState("");
  const [entryType, setEntryType] = useState<DiaryEntry["type"]>("general");

  const { theme } = useTheme();
  const themeColors = themes[theme];
  const { username } = useAuth();

  // Load both from localStorage
  useEffect(() => {
    const savedHobbies = localStorage.getItem(getUserKey(username, "hobbies"));
    if (savedHobbies) setHobbies(JSON.parse(savedHobbies));

    const savedDiary = localStorage.getItem(getUserKey(username, "diary"));
    if (savedDiary) setEntries(JSON.parse(savedDiary));
  }, [username]);

  // ── Hobbies helpers ──
  const saveHobbies = (updated: Hobby[]) => {
    setHobbies(updated);
    localStorage.setItem(getUserKey(username, "hobbies"), JSON.stringify(updated));
  };

  const addHobby = () => {
    if (!newHobbyName.trim()) return;
    saveHobbies([...hobbies, { id: Date.now().toString(), name: newHobbyName, completions: 0, emoji: selectedEmoji }]);
    setNewHobbyName("");
    setShowAddDialog(false);
  };

  const removeHobby = (id: string) => saveHobbies(hobbies.filter((h) => h.id !== id));

  const incrementCompletion = (id: string) => {
    const hobby = hobbies.find((h) => h.id === id);
    if (!hobby || isCompletedToday(hobby)) return;
    saveHobbies(hobbies.map((h) =>
      h.id === id ? { ...h, completions: h.completions + 1, lastCompletedDate: todayString() } : h
    ));
  };

  const completedToday = hobbies.filter(isCompletedToday).length;
  const chartData = hobbies.map((h) => ({ name: h.name, completions: h.completions }));

  // ── Diary helpers ──
  const saveEntries = (updated: DiaryEntry[]) => {
    setEntries(updated);
    localStorage.setItem(getUserKey(username, "diary"), JSON.stringify(updated));
  };

  const addEntry = () => {
    if (!newEntry.trim()) return;
    saveEntries([{ id: Date.now().toString(), date: new Date().toISOString(), content: newEntry, type: entryType }, ...entries]);
    setNewEntry("");
    setShowDiaryDialog(false);
  };

  const deleteEntry = (id: string) => {
    if (confirm("Delete this entry?")) saveEntries(entries.filter((e) => e.id !== id));
  };

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 space-y-5 pb-24"
    >
      {/* ── Tab Header ── */}
      <div className={`flex rounded-2xl p-1 ${themeColors.cardBg} border ${themeColors.border}`}>
        <button
          onClick={() => setActiveTab("hobbies")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
            activeTab === "hobbies" ? "bg-emerald-600 text-white shadow-lg" : `${themeColors.textSecondary} hover:text-white`
          }`}
        >
          <Heart className="w-4 h-4" />
          Hobbies
        </button>
        <button
          onClick={() => setActiveTab("diary")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
            activeTab === "diary" ? "bg-emerald-600 text-white shadow-lg" : `${themeColors.textSecondary} hover:text-white`
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Diary
        </button>
      </div>

      {/* ── Tab Content ── */}
      <AnimatePresence mode="wait">

        {/* ════ HOBBIES TAB ════ */}
        {activeTab === "hobbies" && (
          <motion.div
            key="hobbies"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.22 }}
            className="space-y-4"
          >
            {/* Sub-header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl mb-0.5">Hobbies Tracker</h1>
                <p className={`${themeColors.textSecondary} text-sm`}>Stay engaged and focused</p>
              </div>
              <Button
                onClick={() => setShowAddDialog(true)}
                size="sm"
                className={`${themeColors.accent} ${themeColors.accentHover} transition-all duration-300 hover:scale-110`}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {/* Daily progress */}
            {hobbies.length > 0 && (
              <div className={`${themeColors.cardBg} rounded-xl px-4 py-3 border ${themeColors.border} flex items-center gap-3`}>
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-white">{completedToday} of {hobbies.length} done today</p>
                  <p className={`text-xs ${themeColors.textSecondary}`}>Each hobby can be completed once per day</p>
                </div>
              </div>
            )}

            {/* List */}
            {hobbies.length === 0 ? (
              <div className={`${themeColors.cardBg} rounded-2xl p-8 text-center border ${themeColors.border}`}>
                <p className={`${themeColors.textSecondary} mb-4`}>No hobbies added yet</p>
                <Button onClick={() => setShowAddDialog(true)} className={`${themeColors.accent} ${themeColors.accentHover}`}>
                  Add Your First Hobby
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {hobbies.map((hobby, index) => {
                  const doneToday = isCompletedToday(hobby);
                  return (
                    <motion.div
                      key={hobby.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                      whileHover={{ scale: 1.02 }}
                      className={`${themeColors.cardBg} rounded-xl p-4 flex items-center justify-between border transition-all duration-300 ${
                        doneToday ? "border-emerald-700/50 bg-emerald-950/20" : themeColors.border
                      }`}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="text-3xl">{hobby.emoji}</div>
                        <div className="flex-1">
                          <h3 className={`text-lg ${doneToday ? "text-emerald-300" : ""}`}>{hobby.name}</h3>
                          <p className="text-sm text-gray-400">{hobby.completions} total completions</p>
                          {doneToday && (
                            <div className="flex items-center gap-1 mt-0.5">
                              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                              <span className="text-xs text-emerald-400">Done for today!</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {doneToday ? (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-900/30 border border-emerald-800/50 text-emerald-400 text-xs cursor-not-allowed select-none">
                            <Clock className="w-3 h-3" /> Tomorrow
                          </div>
                        ) : (
                          <Button
                            onClick={() => incrementCompletion(hobby.id)}
                            size="sm"
                            className={`${themeColors.accent} ${themeColors.accentHover} transition-all duration-300 hover:scale-110`}
                          >
                            +1
                          </Button>
                        )}
                        <Button
                          onClick={() => removeHobby(hobby.id)}
                          size="sm"
                          variant="outline"
                          className={`${themeColors.cardBg} border-gray-700 hover:bg-gray-700 transition-all duration-300`}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Chart */}
            {hobbies.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className={`${themeColors.cardBg} rounded-2xl p-4 border ${themeColors.border}`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className={`w-5 h-5 ${themeColors.accentText}`} />
                  <h3 className="text-lg">Progress Chart</h3>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                    <YAxis stroke="#9CA3AF" tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151", borderRadius: "8px" }}
                      labelStyle={{ color: "#F3F4F6" }}
                      itemStyle={{ color: "#10B981" }}
                    />
                    <Bar dataKey="completions" fill="#10B981" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ════ DIARY TAB ════ */}
        {activeTab === "diary" && (
          <motion.div
            key="diary"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.22 }}
            className="space-y-4"
          >
            {/* Sub-header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl mb-0.5">Daily Diary</h1>
                <p className={`${themeColors.textSecondary} text-sm`}>Track your journey</p>
              </div>
              <Button
                onClick={() => setShowDiaryDialog(true)}
                size="sm"
                className={`${themeColors.accent} ${themeColors.accentHover} transition-all duration-300 hover:scale-110`}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {/* Tip */}
            <div className={`${themeColors.cardBg} rounded-xl p-4 border ${themeColors.border}`}>
              <p className={`text-sm ${themeColors.textSecondary}`}>
                💡 Writing helps you reflect on your journey. Note what led to setbacks and what motivates you to keep going.
              </p>
            </div>

            {/* Entries */}
            {entries.length === 0 ? (
              <div className={`${themeColors.cardBg} rounded-2xl p-8 text-center border ${themeColors.border}`}>
                <Calendar className={`w-12 h-12 ${themeColors.textSecondary} mx-auto mb-4`} />
                <p className={`${themeColors.textSecondary} mb-4`}>No entries yet</p>
                <Button onClick={() => setShowDiaryDialog(true)} className={`${themeColors.accent} ${themeColors.accentHover}`}>
                  Write Your First Entry
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {entries.map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ scale: 1.01 }}
                    className={`rounded-xl p-4 border ${getEntryTypeColor(entry.type)} transition-all duration-300`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <span className="text-xs text-gray-400">
                          {format(new Date(entry.date), "MMM dd, yyyy • h:mm a")}
                        </span>
                        <div className="mt-1">
                          <span className="text-xs px-2 py-1 rounded-full bg-gray-800 text-gray-300">
                            {getEntryTypeLabel(entry.type)}
                          </span>
                        </div>
                      </div>
                      <Button onClick={() => deleteEntry(entry.id)} size="sm" variant="ghost" className="hover:bg-gray-800">
                        <Trash2 className="w-4 h-4 text-gray-400" />
                      </Button>
                    </div>
                    <p className="text-gray-200 whitespace-pre-wrap">{entry.content}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Add Hobby Dialog ── */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle>Add New Hobby</DialogTitle>
            <DialogDescription className="text-gray-400">
              Choose a name and emoji for your hobby to start tracking it.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Hobby Name</label>
              <Input
                value={newHobbyName}
                onChange={(e) => setNewHobbyName(e.target.value)}
                placeholder="e.g., Reading, Running, Painting"
                className="bg-gray-800 border-gray-700"
                onKeyDown={(e) => { if (e.key === "Enter") addHobby(); }}
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Choose Emoji</label>
              <div className="grid grid-cols-5 gap-2">
                {HOBBY_EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => setSelectedEmoji(emoji)}
                    className={`text-3xl p-2 rounded-lg transition-all ${
                      selectedEmoji === emoji ? "bg-emerald-600 scale-110" : "bg-gray-800 hover:bg-gray-700"
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
            <Button onClick={addHobby} className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={!newHobbyName.trim()}>
              Add Hobby
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Add Diary Entry Dialog ── */}
      <Dialog open={showDiaryDialog} onOpenChange={setShowDiaryDialog}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle>New Diary Entry</DialogTitle>
            <DialogDescription className="text-gray-400">
              Document your journey, thoughts, and feelings.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Entry Type</label>
              <div className="grid grid-cols-3 gap-2">
                {(["general", "broke", "restart"] as DiaryEntry["type"][]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setEntryType(t)}
                    className={`p-3 rounded-lg text-sm transition-all border-2 ${
                      entryType === t
                        ? t === "broke"   ? "bg-red-900 border-red-600"
                        : t === "restart" ? "bg-emerald-900 border-emerald-600"
                        :                   "bg-gray-700 border-gray-500"
                        : "bg-gray-800 border-transparent"
                    }`}
                  >
                    {t === "general" ? "Journal" : t === "broke" ? "Setback" : "Fresh Start"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-2 block">What's on your mind?</label>
              <Textarea
                value={newEntry}
                onChange={(e) => setNewEntry(e.target.value)}
                placeholder="Write about your thoughts, feelings, or what happened today..."
                className="bg-gray-800 border-gray-700 min-h-[150px]"
              />
            </div>
            <Button onClick={addEntry} className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={!newEntry.trim()}>
              Save Entry
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
