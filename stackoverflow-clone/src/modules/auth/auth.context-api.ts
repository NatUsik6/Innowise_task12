import { createContext } from "react";
import type { UserDto } from "./auth.types";

export interface AuthContextType {
  user: UserDto | null;
  isAuthenticated: boolean;
  login: (user: UserDto) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);