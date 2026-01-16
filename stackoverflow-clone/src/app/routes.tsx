import { Layout } from "../components/Layout";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { PublicRoute } from "../components/ProtectedRoute/PublicRoute";
import { AccountPage } from "../pages/AccountPage";
import { CreatePostPage } from "../pages/CreatePostPage";
import { CreateQuestionPage } from "../pages/CreateQuestionPage";
import { EditPostPage } from "../pages/EditPostPage";
import { EditQuestionPage } from "../pages/EditQuestionPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { MyPostsPage } from "../pages/MyPostPage";
import { PostPage } from "../pages/PostPage";
import { QuestionsPage } from "../pages/QuestionsPage";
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
      { 
        path: "/post/:id/edit",
        element: (
          <ProtectedRoute>
            <EditPostPage />
          </ProtectedRoute>
        ) 
      },
      { 
        path: "/create", 
        element: (
          <ProtectedRoute>
            <CreatePostPage />
          </ProtectedRoute>
        ) 
      },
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
      { path: '/questions', element: <QuestionsPage /> },
      {
        path: '/questions/create',
        element: (
          <ProtectedRoute>
            <CreateQuestionPage />
          </ProtectedRoute>
        ),
      },
      { path: "/questions/:id", element: <PostPage /> },
      {
        path: '/questions/:id/edit',
        element: (
          <ProtectedRoute>
            <EditQuestionPage />
          </ProtectedRoute>
        ),
      }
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
