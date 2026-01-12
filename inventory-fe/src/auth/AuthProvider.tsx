import React, { createContext, useState, ReactNode } from 'react';

import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (username: string, password: string) => {
    // Implement login logic here, e.g., API call to authenticate user
    // On success, set the user state
    // Placeholder auth: marks the session as logged in.
    // If your backend exposes a login endpoint, replace this with a real API call.
    setUser({ id: 'local', username, email: username, token: 'local-token' });
  };

  const logout = () => {
    // Implement logout logic here
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};