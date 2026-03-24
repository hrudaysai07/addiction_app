import { Link, useLocation } from "react-router";
import { Home, TrendingUp, Heart, Library, UserCircle } from "lucide-react";
import { useTheme, themes } from "../contexts/ThemeContext";

export function Navigation() {
  const location = useLocation();
  const { theme } = useTheme();
  const themeColors = themes[theme];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/levels", icon: TrendingUp, label: "Levels" },
    { path: "/hobbies", icon: Heart, label: "Hobbies" },
    { path: "/library", icon: Library, label: "Library" },
    { path: "/profile", icon: UserCircle, label: "Profile" },
  ];

  return (
    <nav className={`fixed bottom-0 left-0 right-0 ${themeColors.cardBg} border-t ${themeColors.border} max-w-md mx-auto transition-colors duration-500`}>
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-all duration-300 ${
                active ? `${themeColors.accentText} scale-110` : themeColors.textSecondary
              }`}
            >
              <Icon className={`w-5 h-5 mb-1 transition-transform duration-300 ${active ? "scale-110" : ""}`} />
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
