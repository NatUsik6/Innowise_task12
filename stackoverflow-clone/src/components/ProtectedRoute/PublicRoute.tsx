import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../modules/auth/hooks/useAuth";

export function PublicRoute({children}: {children: ReactNode}) {
  const {isAuthenticated} = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/home" replace />
  }

  return children;
}