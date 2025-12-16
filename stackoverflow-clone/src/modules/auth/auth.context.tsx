import { useState, type ReactNode } from "react";
import { AuthContext } from "./auth.context-api";

const TOKEN_KEY = 'token';

export const AuthProvider = ({children}: {children: ReactNode}) => {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem(TOKEN_KEY);
  });

  const isAuthenticated = Boolean(token);

  const login = (newToken: string) => {
    setToken(newToken);
    localStorage.setItem(TOKEN_KEY, newToken);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem(TOKEN_KEY);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login , logout, user: null,}}>
      {children}
    </AuthContext.Provider>
  );
};