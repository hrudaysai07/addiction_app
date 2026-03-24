import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type User = {
  username: string;
  password: string;
  createdAt: number;
};

type AuthContextType = {
  isAuthenticated: boolean;
  username: string | null;
  login: (username: string, password: string) => boolean;
  signup: (username: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const savedUsername = localStorage.getItem("reboot_current_user");
    const savedSessionTime = localStorage.getItem("reboot_session_time");
    
    if (savedUsername && savedSessionTime) {
      const sessionTime = parseInt(savedSessionTime);
      const now = Date.now();
      
      // Check if session is still valid (within 7 days)
      if (now - sessionTime < SESSION_DURATION) {
        setIsAuthenticated(true);
        setUsername(savedUsername);
      } else {
        // Session expired, clear it
        localStorage.removeItem("reboot_current_user");
        localStorage.removeItem("reboot_session_time");
      }
    }
  }, []);

  const signup = (username: string, password: string): boolean => {
    if (!username.trim() || !password.trim()) {
      return false;
    }

    // Check if username already exists
    const users = getAllUsers();
    if (users.find((u) => u.username === username)) {
      return false; // Username already taken
    }

    // Create new user
    const newUser: User = {
      username,
      password, // In a real app, this should be hashed
      createdAt: Date.now(),
    };

    users.push(newUser);
    localStorage.setItem("reboot_users", JSON.stringify(users));

    // Auto-login after signup
    setIsAuthenticated(true);
    setUsername(username);
    localStorage.setItem("reboot_current_user", username);
    localStorage.setItem("reboot_session_time", Date.now().toString());

    return true;
  };

  const login = (username: string, password: string): boolean => {
    const users = getAllUsers();
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      return false; // Invalid credentials
    }

    setIsAuthenticated(true);
    setUsername(username);
    localStorage.setItem("reboot_current_user", username);
    localStorage.setItem("reboot_session_time", Date.now().toString());

    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUsername(null);
    localStorage.removeItem("reboot_current_user");
    localStorage.removeItem("reboot_session_time");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

// Helper function to get all users
function getAllUsers(): User[] {
  const usersJson = localStorage.getItem("reboot_users");
  return usersJson ? JSON.parse(usersJson) : [];
}

// Helper function to get user-scoped localStorage key
export function getUserKey(username: string | null, key: string): string {
  if (!username) return key;
  return `reboot_${username}_${key}`;
}
