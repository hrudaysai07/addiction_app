import { useState, useEffect } from "react";
import { Calendar, Plus, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { format } from "date-fns";
import { useTheme, themes } from "../contexts/ThemeContext";
import { useAuth, getUserKey } from "../contexts/AuthContext";
import { motion } from "motion/react";

type DiaryEntry = {
  id: string;
  date: string;
  content: string;
  type: "broke" | "restart" | "general";
};

export function Diary() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newEntry, setNewEntry] = useState("");
  const [entryType, setEntryType] = useState<"broke" | "restart" | "general">("general");
  const { theme } = useTheme();
  const themeColors = themes[theme];
  const { username } = useAuth();

  useEffect(() => {
    const saved = localStorage.getItem(getUserKey(username, "diary"));
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, [username]);

  const saveEntries = (updatedEntries: DiaryEntry[]) => {
    setEntries(updatedEntries);
    localStorage.setItem(getUserKey(username, "diary"), JSON.stringify(updatedEntries));
  };

  const addEntry = () => {
    if (!newEntry.trim()) return;

    const entry: DiaryEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      content: newEntry,
      type: entryType,
    };

    saveEntries([entry, ...entries]);
    setNewEntry("");
    setShowAddDialog(false);
  };

  const deleteEntry = (id: string) => {
    if (confirm("Delete this entry?")) {
      saveEntries(entries.filter((e) => e.id !== id));
    }
  };

  const getEntryTypeColor = (type: DiaryEntry["type"]) => {
    switch (type) {
      case "broke":
        return "bg-red-900/30 border-red-700";
      case "restart":
        return "bg-emerald-900/30 border-emerald-700";
      default:
        return "bg-gray-900 border-gray-800";
    }
  };

  const getEntryTypeLabel = (type: DiaryEntry["type"]) => {
    switch (type) {
      case "broke":
        return "Setback";
      case "restart":
        return "Fresh Start";
      default:
        return "Journal";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl mb-1">Daily Diary</h1>
          <p className={`${themeColors.textSecondary} text-sm`}>Track your journey</p>
        </div>
        <Button
          onClick={() => setShowAddDialog(true)}
          size="sm"
          className={`${themeColors.accent} ${themeColors.accentHover} transition-all duration-300 hover:scale-110`}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Info Card */}
      <div className={`${themeColors.cardBg} rounded-xl p-4 border ${themeColors.border} transition-colors duration-500`}>
        <p className={`text-sm ${themeColors.textSecondary}`}>
          💡 Writing helps you reflect on your journey. Note what led to setbacks
          and what motivates you to keep going.
        </p>
      </div>

      {/* Entries List */}
      {entries.length === 0 ? (
        <div className={`${themeColors.cardBg} rounded-2xl p-8 text-center border ${themeColors.border} transition-colors duration-500`}>
          <Calendar className={`w-12 h-12 ${themeColors.textSecondary} mx-auto mb-4`} />
          <p className={`${themeColors.textSecondary} mb-4`}>No entries yet</p>
          <Button
            onClick={() => setShowAddDialog(true)}
            className={`${themeColors.accent} ${themeColors.accentHover}`}
          >
            Write Your First Entry
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className={`rounded-xl p-4 border ${getEntryTypeColor(
                entry.type
              )} transition-all duration-300`}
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
                <Button
                  onClick={() => deleteEntry(entry.id)}
                  size="sm"
                  variant="ghost"
                  className="hover:bg-gray-800"
                >
                  <Trash2 className="w-4 h-4 text-gray-400" />
                </Button>
              </div>
              
              <p className="text-gray-200 whitespace-pre-wrap">{entry.content}</p>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add Entry Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle>New Diary Entry</DialogTitle>
            <DialogDescription className="text-gray-400">
              Document your journey, thoughts, and feelings.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">
                Entry Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setEntryType("general")}
                  className={`p-3 rounded-lg text-sm transition-all ${
                    entryType === "general"
                      ? "bg-gray-700 border-2 border-gray-500"
                      : "bg-gray-800 border-2 border-transparent"
                  }`}
                >
                  Journal
                </button>
                <button
                  onClick={() => setEntryType("broke")}
                  className={`p-3 rounded-lg text-sm transition-all ${
                    entryType === "broke"
                      ? "bg-red-900 border-2 border-red-600"
                      : "bg-gray-800 border-2 border-transparent"
                  }`}
                >
                  Setback
                </button>
                <button
                  onClick={() => setEntryType("restart")}
                  className={`p-3 rounded-lg text-sm transition-all ${
                    entryType === "restart"
                      ? "bg-emerald-900 border-2 border-emerald-600"
                      : "bg-gray-800 border-2 border-transparent"
                  }`}
                >
                  Fresh Start
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">
                What's on your mind?
              </label>
              <Textarea
                value={newEntry}
                onChange={(e) => setNewEntry(e.target.value)}
                placeholder="Write about your thoughts, feelings, or what happened today..."
                className="bg-gray-800 border-gray-700 min-h-[150px]"
              />
            </div>

            <Button
              onClick={addEntry}
              className="w-full bg-emerald-600 hover:bg-emerald-700"
              disabled={!newEntry.trim()}
            >
              Save Entry
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}