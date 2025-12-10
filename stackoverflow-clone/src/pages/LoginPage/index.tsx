import { useAuth } from "../../modules/auth/auth.context";

export const LoginPage = () => {

  const {login, isAuthenticated} = useAuth();

  const handleLogin = () => {
    login("my_fake_token");
  };

  return (
    <div>
      <h1>Login Page</h1>
      <p>User {isAuthenticated ? "logged" : "not logged"}</p>
      <button onClick={handleLogin}>Login</button>
    </div>
  ); 
};