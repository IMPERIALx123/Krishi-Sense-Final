import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  username: string;
  email: string;
}

interface FarmData {
  state: string;
  district: string;
  landSize: number;
  hasSown: boolean;
  crop: string;
  monthsSinceSowing: number;
  soilTestDone: boolean;
  nitrogen?: number;
  phosphorus?: number;
  potassium?: number;
  ph?: number;
}

interface AuthContextType {
  user: User | null;
  farmData: FarmData | null;
  isOnboarded: boolean;
  signIn: (email: string, password: string) => boolean;
  signUp: (username: string, email: string, password: string) => boolean;
  logout: () => void;
  setFarmData: (data: FarmData) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('krishi-user');
    return stored ? JSON.parse(stored) : null;
  });
  const [farmData, setFarmDataState] = useState<FarmData | null>(() => {
    const stored = localStorage.getItem('krishi-farm');
    return stored ? JSON.parse(stored) : null;
  });

  const signUp = (username: string, email: string, _password: string) => {
    const u = { username, email };
    setUser(u);
    localStorage.setItem('krishi-user', JSON.stringify(u));
    localStorage.setItem('krishi-users', JSON.stringify({ ...JSON.parse(localStorage.getItem('krishi-users') || '{}'), [email]: { username, password: _password } }));
    return true;
  };

  const signIn = (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('krishi-users') || '{}');
    if (users[email] && users[email].password === password) {
      const u = { username: users[email].username, email };
      setUser(u);
      localStorage.setItem('krishi-user', JSON.stringify(u));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setFarmDataState(null);
    localStorage.removeItem('krishi-user');
    localStorage.removeItem('krishi-farm');
  };

  const setFarmData = (data: FarmData) => {
    setFarmDataState(data);
    localStorage.setItem('krishi-farm', JSON.stringify(data));
  };

  return (
    <AuthContext.Provider value={{ user, farmData, isOnboarded: !!farmData, signIn, signUp, logout, setFarmData }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
