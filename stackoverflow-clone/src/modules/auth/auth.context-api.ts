import { createContext } from "react";
import type { UserDto } from "./auth.api";

export interface AuthContextType {
  user: UserDto | null;
  isAuthenticated: boolean;
  login: (newToken: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);