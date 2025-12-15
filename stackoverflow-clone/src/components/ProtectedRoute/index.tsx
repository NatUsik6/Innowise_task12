import type { ReactNode } from "react";
import { useAuth } from "../../modules/auth/hooks/useAuth";
import { Navigate } from "react-router-dom";

export function ProtectedRoute({children}: {children: ReactNode}) {
  const {token} = useAuth();

  if(!token) {
    return <Navigate to="/login" replace />
  }

  return children;
}