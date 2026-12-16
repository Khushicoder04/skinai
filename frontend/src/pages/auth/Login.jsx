
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserRound,
  ShieldCheck,
} from "lucide-react";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth`;

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const isAdmin = new URLSearchParams(location.search).get("role") === "admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const successMessage = location.state?.message;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      // Check the selected account type before saving credentials.
      if (isAdmin && data.user.role !== "admin") {
        throw new Error("This account does not have administrator access.");
      }

      if (!isAdmin && data.user.role === "admin") {
        throw new Error("Please use the Admin Login option.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.user.role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else if (data.user.role === "dermatologist") {
        navigate("/dermatologist/dashboard", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080b14] flex items-center justify-center px-5 py-10 text-white">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl">

        <Link to="/" className="text-2xl font-bold">
          Skin<span className="text-cyan-400">AI</span>
        </Link>

        <h1 className="mt-8 text-3xl font-bold">
          {isAdmin ? "Admin Login" : "Welcome back"}
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          {isAdmin
            ? "Sign in to manage the SkinAI platform."
            : "Sign in to continue to your SkinAI account."}
        </p>

        {/* Account type selection */}
        <div className="mt-7 grid grid-cols-2 gap-3">
          <Link
            to="/login"
            className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition ${
              !isAdmin
                ? "border-cyan-400 bg-cyan-400/10 text-cyan-400"
                : "border-white/10 text-gray-400 hover:bg-white/5"
            }`}
          >
            <UserRound size={18} />
            User
          </Link>

          <Link
            to="/login?role=admin"
            className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition ${
              isAdmin
                ? "border-purple-400 bg-purple-400/10 text-purple-400"
                : "border-white/10 text-gray-400 hover:bg-white/5"
            }`}
          >
            <ShieldCheck size={18} />
            Admin
          </Link>
        </div>

        {successMessage && (
          <p className="mt-5 rounded-lg bg-green-500/10 p-3 text-sm text-green-400">
            {successMessage}
          </p>
        )}

        <form onSubmit={handleLogin} className="mt-7 space-y-5">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Email address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4">
              <Mail size={18} className="text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent py-3 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <div className="mb-2 flex justify-between">
              <label className="text-sm text-gray-300">
                Password
              </label>

              <Link
                to="/forgot-password"
                className="text-sm text-cyan-400"
              >
                Forgot password?
              </Link>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4">
              <Lock size={18} className="text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-transparent py-3 outline-none"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full rounded-xl py-3 font-semibold text-white transition disabled:opacity-50 ${
              isAdmin
                ? "bg-purple-600 hover:bg-purple-500"
                : "bg-cyan-500 text-black hover:bg-cyan-400"
            }`}
          >
            {loading
              ? "Signing in..."
              : isAdmin
                ? "Sign In as Admin"
                : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <Link
            to={isAdmin ? "/register?role=admin" : "/register"}
            className="font-semibold text-cyan-400"
          >
            Create account
          </Link>
        </p>

        <p className="mt-5 text-center text-xs text-gray-500">
          {isAdmin
            ? "Authorized administrators only."
            : "Your skin health journey starts here."}
        </p>
      </div>
    </div>
  );
}
