"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type AuthUser = { id: string; name: string; email: string };

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  ready: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
};

const TOKEN_KEY = "vandal_token";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  // Restore session on mount.
  useEffect(() => {
    const stored = window.localStorage.getItem(TOKEN_KEY);
    if (!stored) {
      setReady(true);
      return;
    }
    fetch("/api/auth/me", { headers: { Authorization: `Bearer ${stored}` } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) {
          setUser(data.user as AuthUser);
          setToken(stored);
        } else {
          window.localStorage.removeItem(TOKEN_KEY);
        }
      })
      .catch(() => window.localStorage.removeItem(TOKEN_KEY))
      .finally(() => setReady(true));
  }, []);

  const persist = useCallback((nextToken: string, nextUser: AuthUser) => {
    window.localStorage.setItem(TOKEN_KEY, nextToken);
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const login = useCallback<AuthContextValue["login"]>(
    async (email, password) => {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) return { ok: false, error: data?.error ?? "Gagal masuk." };
        persist(data.token, data.user);
        return { ok: true };
      } catch {
        return { ok: false, error: "Tidak dapat terhubung ke server." };
      }
    },
    [persist]
  );

  const register = useCallback<AuthContextValue["register"]>(
    async (name, email, password) => {
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) return { ok: false, error: data?.error ?? "Gagal mendaftar." };
        persist(data.token, data.user);
        return { ok: true };
      } catch {
        return { ok: false, error: "Tidak dapat terhubung ke server." };
      }
    },
    [persist]
  );

  const logout = useCallback(async () => {
    const current = window.localStorage.getItem(TOKEN_KEY);
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: current ? { Authorization: `Bearer ${current}` } : {},
      });
    } catch {
      /* ignore network errors on logout */
    }
    window.localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, token, ready, login, register, logout }),
    [user, token, ready, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
