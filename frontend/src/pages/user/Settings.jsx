
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ScanFace,
  History,
  BookOpen,
  CalendarDays,
  Settings as SettingsIcon,
  LogOut,
  User,
  Mail,
  Lock,
  Save,
  ShieldCheck,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Settings() {
  const navigate = useNavigate();

  const savedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [name, setName] = useState(savedUser.name || "");
  const [email, setEmail] = useState(savedUser.email || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const updateProfile = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to update profile.");
      }

      const updatedUser = result.data || { ...savedUser, name, email };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setName(updatedUser.name || name);
      setEmail(updatedUser.email || email);
      setMessage("Profile updated successfully.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const updatePassword = async (e) => {
    e.preventDefault();
    setMessage("");

    if (newPassword.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("New passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/change-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to change password.");
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setMessage("Password changed successfully.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Skin Analysis", icon: ScanFace, path: "/analyze" },
    { name: "History", icon: History, path: "/history" },
    { name: "Education", icon: BookOpen, path: "/resources" },
    { name: "Appointments", icon: CalendarDays, path: "/appointments" },
    { name: "Settings", icon: SettingsIcon, path: "/settings" },
  ];

  return (
    <div className="min-h-screen bg-[#080e1a] text-white md:flex">
      <aside className="w-full border-r border-slate-800 bg-[#0d1525] p-6 md:fixed md:inset-y-0 md:w-64">
        <h1 className="mb-10 text-2xl font-bold">
          Skin<span className="text-cyan-400">AI</span>
        </h1>

        <p className="mb-5 text-xs uppercase tracking-widest text-slate-500">
          Workspace
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
                  item.name === "Settings"
                    ? "bg-cyan-500/15 text-cyan-400"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <button
          onClick={logout}
          className="mt-10 flex w-full items-center gap-3 border-t border-slate-800 pt-8 text-red-400 hover:text-red-300"
        >
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:ml-64 md:p-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8">
            <p className="mb-2 text-sm text-cyan-400">ACCOUNT</p>
            <h2 className="text-3xl font-bold">Settings</h2>
            <p className="mt-2 text-slate-400">
              Manage your profile and account security.
            </p>
          </div>

          {message && (
            <div className="mb-6 rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-4 text-sm text-cyan-300">
              {message}
            </div>
          )}

          <section className="mb-7 rounded-2xl border border-slate-800 bg-[#101a2b] p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
                <User size={23} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Profile Information</h3>
                <p className="text-sm text-slate-500">
                  Update your personal details.
                </p>
              </div>
            </div>

            <form onSubmit={updateProfile} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Full Name
                </label>
                <div className="flex items-center rounded-xl border border-slate-800 bg-[#080e1a] px-4">
                  <User size={18} className="text-slate-500" />
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent p-4 outline-none"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Email Address
                </label>
                <div className="flex items-center rounded-xl border border-slate-800 bg-[#080e1a] px-4">
                  <Mail size={18} className="text-slate-500" />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent p-4 outline-none"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <button
                disabled={loading}
                className="flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
              >
                <Save size={18} />
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </section>

          <section className="mb-7 rounded-2xl border border-slate-800 bg-[#101a2b] p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
                <Lock size={23} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Change Password</h3>
                <p className="text-sm text-slate-500">
                  Keep your account secure.
                </p>
              </div>
            </div>

            <form onSubmit={updatePassword} className="space-y-5">
              {[
                {
                  label: "Current Password",
                  value: currentPassword,
                  setter: setCurrentPassword,
                },
                {
                  label: "New Password",
                  value: newPassword,
                  setter: setNewPassword,
                },
                {
                  label: "Confirm New Password",
                  value: confirmPassword,
                  setter: setConfirmPassword,
                },
              ].map((field) => (
                <div key={field.label}>
                  <label className="mb-2 block text-sm text-slate-300">
                    {field.label}
                  </label>
                  <input
                    required
                    type="password"
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-[#080e1a] p-4 outline-none transition focus:border-cyan-500"
                    placeholder={field.label}
                  />
                </div>
              ))}

              <button
                disabled={loading}
                className="rounded-xl bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update Password"}
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#101a2b] p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
                <ShieldCheck size={23} />
              </div>
              <div>
                <h3 className="font-semibold">Account Information</h3>
                <p className="text-sm text-slate-500">
                  Your SkinAI account is protected.
                </p>
              </div>
              <span className="ml-auto rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                Active
              </span>
            </div>
          </section>

          <p className="mt-10 text-center text-xs text-slate-600">
            SkinAI does not provide medical diagnosis. Consult a qualified
            dermatologist for medical advice.
          </p>
        </div>
      </main>
    </div>
  );
}
