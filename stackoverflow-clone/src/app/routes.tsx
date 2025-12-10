import { ProtectedRoute } from "../components/ProtectedRoute";
import { PublicRoute } from "../components/ProtectedRoute/PublicRoute";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/RegisterPage";

export const routes = [
  { path: "/", element: <HomePage /> },
  { path: "/home", 
    element: (
      <ProtectedRoute>
        <HomePage />
      </ProtectedRoute>
    ),
  },
  { path: "/login", 
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
      ),
    },
  { path: "/register", 
    element: (
      <ProtectedRoute>
        <RegisterPage />
      </ProtectedRoute>
    ),
  },
];
