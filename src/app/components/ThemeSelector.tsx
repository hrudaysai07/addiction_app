import { Palette, Check } from "lucide-react";
import { useTheme, themes, Theme } from "../contexts/ThemeContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";

type ThemeSelectorProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const themeColors: Record<Theme, string> = {
  dark: "bg-emerald-600",
  midnight: "bg-blue-600",
  ocean: "bg-cyan-500",
  forest: "bg-green-600",
  sunset: "bg-orange-500",
  minimal: "bg-neutral-700",
};

export function ThemeSelector({ open, onOpenChange }: ThemeSelectorProps) {
  const { theme, setTheme } = useTheme();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gray-900 border-gray-800 text-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Choose Theme
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Select your preferred color theme
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-3">
          {(Object.keys(themes) as Theme[]).map((themeKey) => (
            <button
              key={themeKey}
              onClick={() => {
                setTheme(themeKey);
                onOpenChange(false);
              }}
              className={`p-4 rounded-xl border-2 transition-all ${
                theme === themeKey
                  ? "border-white scale-105"
                  : "border-gray-700 hover:border-gray-500"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">{themes[themeKey].name}</span>
                {theme === themeKey && (
                  <Check className="w-4 h-4 text-emerald-400" />
                )}
              </div>
              <div className={`h-12 rounded-lg ${themeColors[themeKey]}`} />
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
