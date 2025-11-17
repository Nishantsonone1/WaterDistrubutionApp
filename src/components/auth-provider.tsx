'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import type { User } from '@/lib/types';
import { MOCK_USER, MOCK_VENDOR_USER } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (role?: 'customer' | 'vendor') => Promise<void>;
  logout: () => Promise<void>;
  signup: (role?: 'customer' | 'vendor') => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you'd check for a session here from a cookie or localStorage
    const session = sessionStorage.getItem('jal-jeevan-user');
    if (session) {
      setUser(JSON.parse(session));
    }
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const login = async (role: 'customer' | 'vendor' = 'customer') => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    const userToLogin = role === 'vendor' ? MOCK_VENDOR_USER : MOCK_USER;
    sessionStorage.setItem('jal-jeevan-user', JSON.stringify(userToLogin));
    setUser(userToLogin);
    setLoading(false);
  };

  const signup = async (role: 'customer' | 'vendor' = 'customer') => {
    await login(role);
  };

  const logout = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    sessionStorage.removeItem('jal-jeevan-user');
    setUser(null);
    setLoading(false);
  };

  const value = { user, loading, login, logout, signup };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
