import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { User, LoginCredentials, RegisterCredentials } from "../types";

interface AuthContextValue {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (creds: LoginCredentials) => Promise<void>;
  register: (creds: RegisterCredentials) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function getStoredToken(): string | null {
  return sessionStorage.getItem("auth_token") ?? localStorage.getItem("auth_token");
}

function storeToken(token: string, remember: boolean): void {
  if (remember) {
    localStorage.setItem("auth_token", token);
  } else {
    sessionStorage.setItem("auth_token", token);
  }
}

function clearToken(): void {
  localStorage.removeItem("auth_token");
  sessionStorage.removeItem("auth_token");
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(getStoredToken);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!token) return;
    fetch("/api/user", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Invalid token");
        return res.json();
      })
      .then((data: User) => setUser(data))
      .catch(() => {
        clearToken();
        setToken(null);
      });
  }, [token]);

  const login = async (creds: LoginCredentials, remember = false) => {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(creds),
    });
    if (!res.ok) throw new Error("Login failed");
    const data: { token: string; user: User } = await res.json();
    storeToken(data.token, remember);
    setToken(data.token);
    setUser(data.user);
  };

  const register = async (creds: RegisterCredentials) => {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(creds),
    });
    if (!res.ok) throw new Error("Registration failed");
    const data: { token: string; user: User } = await res.json();
    storeToken(data.token, false);
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    clearToken();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated: !!token && !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
