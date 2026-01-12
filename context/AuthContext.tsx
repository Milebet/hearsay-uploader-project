'use client';

import { createContext, useContext } from 'react';

type AuthContextType = {
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  login: () => false,
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const login = (email: string, password: string) => {
    // Mock login
    if (email === 'test@test.com' && password === '123456') {
      document.cookie = 'session=true; path=/';
      return true;
    }
    return false;
  };

  const logout = () => {
    document.cookie = 'session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
  };

  return (
    <AuthContext.Provider value={{ login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
