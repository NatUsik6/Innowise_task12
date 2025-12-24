import { Layout } from "../components/Layout";
import { PublicRoute } from "../components/ProtectedRoute/PublicRoute";
import { CreatePostPage } from "../pages/CreatePostPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { MyPostsPage } from "../pages/MyPostPage";
import { PostPage } from "../pages/PostPage";
import { RegisterPage } from "../pages/RegisterPage";

export const routes = [
  {
    element: <Layout />, 
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/home", element: <HomePage /> },
      { path: "/post/:id", element: <PostPage /> },
      { path: "/create", element: <CreatePostPage /> },
      { path: "/my-posts", element: <MyPostsPage /> },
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
