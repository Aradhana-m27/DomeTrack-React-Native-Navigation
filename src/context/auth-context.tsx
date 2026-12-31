import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

const USERS_KEY = '@spidey_users_v2';
const SESSION_KEY = '@spidey_session_v2';

type UserRecord = {
  username: string;
  passwordHash: string;
  universe: string;
};

type AuthResult = { ok: boolean; error?: string };

type AuthContextValue = {
  currentUser: string | null;
  universe: string | null;
  isLoading: boolean;
  register: (username: string, password: string, universe?: string) => Promise<AuthResult>;
  login: (username: string, password: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function hashSecret(value: string): string {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [universe, setUniverse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SESSION_KEY);
        if (raw) {
          const session = JSON.parse(raw) as { username: string; universe: string };
          setCurrentUser(session.username);
          setUniverse(session.universe);
        }
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  async function readUsers(): Promise<Record<string, UserRecord>> {
    const raw = await AsyncStorage.getItem(USERS_KEY);
    if (!raw) return {};
    try {
      return JSON.parse(raw) as Record<string, UserRecord>;
    } catch {
      return {};
    }
  }

  async function register(username: string, password: string, selectedUniverse = 'Earth-1610') {
    const cleanUser = username.trim().toLowerCase();
    if (cleanUser.length < 3) {
      return { ok: false, error: 'Spider-ID must be at least 3 characters.' };
    }
    if (password.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }

    const users = await readUsers();
    if (users[cleanUser]) {
      return { ok: false, error: 'That Spider-ID already exists. Sign in instead.' };
    }

    const record: UserRecord = {
      username: cleanUser,
      passwordHash: hashSecret(`${cleanUser}::${password}`),
      universe: selectedUniverse.trim() || 'Earth-1610',
    };
    users[cleanUser] = record;

    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    await AsyncStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ username: record.username, universe: record.universe })
    );
    setCurrentUser(record.username);
    setUniverse(record.universe);
    return { ok: true };
  }

  async function login(username: string, password: string) {
    const cleanUser = username.trim().toLowerCase();
    if (!cleanUser || !password) {
      return { ok: false, error: 'Enter both Spider-ID and password.' };
    }

    const users = await readUsers();
    const record = users[cleanUser];
    if (!record || record.passwordHash !== hashSecret(`${cleanUser}::${password}`)) {
      return { ok: false, error: 'Invalid Spider-ID or password.' };
    }

    await AsyncStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ username: record.username, universe: record.universe })
    );
    setCurrentUser(record.username);
    setUniverse(record.universe);
    return { ok: true };
  }

  async function logout() {
    await AsyncStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
    setUniverse(null);
  }

  return (
    <AuthContext.Provider value={{ currentUser, universe, isLoading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}