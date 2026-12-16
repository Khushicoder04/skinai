
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth`;

export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const isAdmin = new URLSearchParams(location.search).get("role") === "admin";

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    adminCode: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (isAdmin && !form.adminCode.trim()) {
      setError("Admin invitation code is required.");
      return;
    }

    try {
      setLoading(true);

      const endpoint = isAdmin
        ? `${API_URL}/admin-register`
        : `${API_URL}/register`;

      const body = {
        name: form.name,
        email: form.email,
        password: form.password,
      };

      if (isAdmin) {
        body.adminCode = form.adminCode.trim();
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      navigate(isAdmin ? "/login?role=admin" : "/login", {
        state: {
          message: isAdmin
            ? "Admin account created successfully. Please log in."
            : "Account created successfully. Please log in.",
        },
      });
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080b14] flex items-center justify-center px-5 py-10 text-white">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl">

        <Link to="/" className="text-2xl font-bold tracking-tight">
          Skin<span className="text-cyan-400">AI</span>
        </Link>

        <h1 className="mt-8 text-3xl font-bold">
          {isAdmin ? "Create Admin Account" : "Create your account"}
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          {isAdmin
            ? "Register an authorized SkinAI administrator."
            : "Start your skin health journey with SkinAI."}
        </p>

        {/* Account type selection */}
        <div className="mt-7 grid grid-cols-2 gap-3">
          <Link
            to="/register"
            className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition ${
              !isAdmin
                ? "border-cyan-400 bg-cyan-400/10 text-cyan-400"
                : "border-white/10 text-gray-400 hover:bg-white/5"
            }`}
          >
            <User size={18} />
            User
          </Link>

          <Link
            to="/register?role=admin"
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

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Full name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4">
              <User size={18} className="text-gray-400" />

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full bg-transparent py-3 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Email
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4">
              <Mail size={18} className="text-gray-400" />

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full bg-transparent py-3 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4">
              <Lock size={18} className="text-gray-400" />

              <input
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                placeholder="Minimum 6 characters"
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

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Confirm password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4">
              <Lock size={18} className="text-gray-400" />

              <input
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className="w-full bg-transparent py-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Only displayed for admin registration */}
          {isAdmin && (
            <div>
              <label className="mb-2 block text-sm text-purple-300">
                Admin Invitation Code
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-purple-400/30 bg-purple-400/5 px-4">
                <ShieldCheck size={18} className="text-purple-400" />

                <input
                  name="adminCode"
                  type="password"
                  value={form.adminCode}
                  onChange={handleChange}
                  placeholder="Enter your invitation code"
                  className="w-full bg-transparent py-3 outline-none"
                  required
                />
              </div>

              <p className="mt-2 text-xs text-gray-500">
                Admin registration is restricted to authorized persons.
              </p>
            </div>
          )}

          {error && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full rounded-xl py-3 font-semibold transition disabled:opacity-50 ${
              isAdmin
                ? "bg-purple-600 text-white hover:bg-purple-500"
                : "bg-cyan-500 text-black hover:bg-cyan-400"
            }`}
          >
            {loading
              ? "Creating account..."
              : isAdmin
                ? "Create Admin Account"
                : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            to={isAdmin ? "/login?role=admin" : "/login"}
            className="font-semibold text-cyan-400"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
