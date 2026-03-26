import React, { createContext, useContext, useState, useCallback } from "react";

interface AuthContextType {
  isLoggedIn: boolean;
  isDemo: boolean;
  userName: string;
  login: (email: string, password: string) => boolean;
  loginDemo: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDemo, setIsDemo] = useState(false);
  const [userName, setUserName] = useState("");

  const login = useCallback((email: string, password: string) => {
    if (email === "demo@shecare.app" && password === "demo123") {
      setIsLoggedIn(true);
      setIsDemo(true);
      setUserName("Priya");
      return true;
    }
    // Accept any credentials for demo
    setIsLoggedIn(true);
    setIsDemo(false);
    setUserName(email.split("@")[0]);
    return true;
  }, []);

  const loginDemo = useCallback(() => {
    setIsLoggedIn(true);
    setIsDemo(true);
    setUserName("Priya");
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setIsDemo(false);
    setUserName("");
  }, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn, isDemo, userName, login, loginDemo, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be within AuthProvider");
  return ctx;
};
