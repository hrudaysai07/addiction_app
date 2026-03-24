import { Outlet } from "react-router";
import { Navigation } from "./Navigation";
import { useTheme, themes } from "../contexts/ThemeContext";
import { useAuth } from "../contexts/AuthContext";
import { useEffect } from "react";
import { useNavigate } from "react-router";

export function Root() {
  const { theme } = useTheme();
  const themeColors = themes[theme];
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className={`h-screen ${themeColors.bg} ${themeColors.text} flex flex-col max-w-md mx-auto transition-colors duration-500`}>
      <div className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </div>
      <Navigation />
    </div>
  );
}