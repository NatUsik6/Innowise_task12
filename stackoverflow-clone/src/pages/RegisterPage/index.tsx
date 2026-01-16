import { useState } from "react";
import { Input } from "../../ui/Input/Input";
import { Button } from "../../ui/Button/Button";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../../modules/auth/auth.api";
import { useAuth } from "../../modules/auth/hooks/useAuth";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister =  async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (username.length < 5) {
      setError("Username must be at least 5 characters long");
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])(?=.{8,})/;
    if (!passwordRegex.test(password)) {
      setError("Password is too weak. Please check the requirements below.");
      return;
    }

    if (!username || !password || !confirm) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      await registerUser({ username, password });
      const user = await loginUser({ username, password });
      login(user);
      navigate("/home");
    } catch (_err) {
      void _err; 
      setError("Registration/Login failed. This username may already be taken or server error.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleRegister}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm flex flex-col gap-4"
      >
        <h2 className="text-xl font-semibold text-center">Register</h2>
        <div className="flex flex-col gap-1">
          <Input
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Create a username"
            disabled={isLoading}
          />
          <p className="text-[10px] text-gray-400 uppercase italic px-1">
            * At least 5 characters long
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <Input
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            disabled={isLoading}
          />
          <p className="text-[10px] text-gray-400 uppercase italic px-1 leading-tight">
            * Min 8 chars, must include: uppercase, lowercase, number and symbol (!@#$%^&*)
          </p>
        </div>
        <Input
          type="password"
          label="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Confirm password"
          disabled={isLoading}
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Creating account...' : 'Create account'}
        </Button>
        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
};
