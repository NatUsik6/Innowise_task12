import { Layout } from "../components/Layout";
import { PublicRoute } from "../components/ProtectedRoute/PublicRoute";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/RegisterPage";

export const routes = [
  {
    element: <Layout />, 
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/home", element: <HomePage /> },
      { path: "/post/:id", element: <div>Страница поста (в разработке)</div> },
    ]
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
      <PublicRoute>
        <RegisterPage />
      </PublicRoute>
    ),
  },
];
