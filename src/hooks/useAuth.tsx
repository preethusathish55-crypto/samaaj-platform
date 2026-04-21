import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api, getStoredToken, setStoredToken } from "@/lib/api";

export type AuthUser = {
  id: string;
  email: string;
  full_name: string;
  community: string | null;
  city: string | null;
  phone: string | null;
  bio: string | null;
  roles: string[];
};

type AuthPayload = {
  token: string;
  user: AuthUser;
};

type SignInInput = {
  email: string;
  password: string;
};

type SignUpInput = SignInInput & {
  fullName: string;
  community?: string;
  city?: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  signIn: (input: SignInInput) => Promise<AuthUser>;
  signUp: (input: SignUpInput) => Promise<AuthUser>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<AuthUser | null>;
  updateUser: (user: AuthUser) => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return null;
    }

    try {
      const data = await api.get<{ user: AuthUser }>("/auth/me", token);
      setUser(data.user);
      return data.user;
    } catch {
      setStoredToken(null);
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const signIn = useCallback(async (input: SignInInput) => {
    const data = await api.post<AuthPayload>("/auth/signin", input);
    setStoredToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const signUp = useCallback(async (input: SignUpInput) => {
    const data = await api.post<AuthPayload>("/auth/signup", input);
    setStoredToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const signOut = useCallback(async () => {
    setStoredToken(null);
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    loading,
    signIn,
    signUp,
    signOut,
    refreshUser,
    updateUser: setUser,
  }), [loading, refreshUser, signIn, signOut, signUp, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
