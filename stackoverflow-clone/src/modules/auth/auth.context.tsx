import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./auth.context-api";
import { getAuthUser, logoutUser } from "./auth.api";
import type { UserDto } from "./auth.types";

export const AuthProvider = ({children}: {children: ReactNode}) => {
  const [user, setUser] = useState<UserDto | null>(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = Boolean(user);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authUser = await getAuthUser();
        setUser(authUser);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);


  const login = (userData: UserDto) => {
    setUser(userData);
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
  };

  if (loading) {
    return <div>Loading user session...</div> 
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, user}}>
      {children}
    </AuthContext.Provider>
  );
};