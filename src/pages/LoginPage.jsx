import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import LoginPromoBanner from "../components/auth/LoginPromoBanner";
import LoginForm from "../components/auth/LoginForm";

const LoginPage = () => {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleAuth = async ({ isSignUp, name, email, password }) => {
    setError("");
    setSubmitting(true);
    try {
      const user = isSignUp
        ? await register(name, email, password)
        : await login(email, password);

      navigate(user.role === "admin" ? "/admin" : "/home");
    } catch (err) {
      setError(err.message || "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-white font-sans overflow-hidden">
      <LoginPromoBanner />
      <LoginForm onSubmit={handleAuth} error={error} submitting={submitting} />
    </div>
  );
};

export default LoginPage;