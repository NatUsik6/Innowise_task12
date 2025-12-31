import { Layout } from "../components/Layout";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { PublicRoute } from "../components/ProtectedRoute/PublicRoute";
import { AccountPage } from "../pages/AccountPage";
import { CreatePostPage } from "../pages/CreatePostPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { MyPostsPage } from "../pages/MyPostPage";
import { PostPage } from "../pages/PostPage";
import { RegisterPage } from "../pages/RegisterPage";
import { UserPage } from "../pages/UserPage";
import { UsersPage } from "../pages/UsersPage";

export const routes = [
  {
    element: <Layout />, 
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/home", element: <HomePage /> },
      { path: "/post/:id", element: <PostPage /> },
      { path: "/create", element: <CreatePostPage /> },
      { path: "/my-posts", element: <MyPostsPage /> },
      { path: "/users", element: <UsersPage /> },
      { path: "/user/:id", element: <UserPage /> },
      { 
        path: "/account", 
        element: (
          <ProtectedRoute>
            <AccountPage />
          </ProtectedRoute>
        ) 
      },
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
