
import { useState, useEffect } from "react";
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
  Sun,
  Moon,
  Monitor,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Settings() {
  const navigate = useNavigate();

  const [theme, setTheme] = useState(
    localStorage.getItem("skinai-theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("skinai-theme", theme);
  }, [theme]);

  const changeTheme = (selectedTheme) => {
    setTheme(selectedTheme);
  };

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

  const passwordFields = [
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
  ];

  return (
    <div className="settings-page min-h-screen md:flex">
      <style>{`
        .settings-page {
          background: #080e1a;
          color: #f8fafc;
          transition: background 0.25s ease, color 0.25s ease;
        }

        .settings-sidebar {
          background: #0d1525;
          border-color: #1e293b;
        }

        .settings-card {
          background: #101a2b;
          border: 1px solid #1e293b;
          border-radius: 18px;
        }

        .settings-input {
          width: 100%;
          background: #080e1a;
          color: #f8fafc;
          border: 1px solid #263449;
          border-radius: 12px;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }

        .settings-input:focus {
          border-color: #06b6d4;
        }

        .settings-input::placeholder {
          color: #64748b;
        }

        .settings-label {
          display: block;
          margin-bottom: 8px;
          color: #cbd5e1;
          font-size: 14px;
        }

        .settings-muted {
          color: #94a3b8;
        }

        .settings-subtle {
          color: #64748b;
        }

        .settings-nav {
          color: #94a3b8;
          transition: background 0.2s, color 0.2s;
        }

        .settings-nav:hover {
          background: #1e293b;
          color: #f8fafc;
        }

        .settings-nav.active {
          background: rgba(6,182,212,0.15);
          color: #22d3ee;
        }

        .settings-theme-option {
          border: 1px solid #334155;
          background: #0f172a;
          color: #f8fafc;
          transition: all 0.2s ease;
        }

        .settings-theme-option:hover {
          border-color: #64748b;
        }

        .settings-theme-option.selected {
          border-color: #06b6d4;
          background: rgba(6,182,212,0.1);
        }

        .settings-divider {
          border-color: #1e293b;
        }

        html[data-theme="light"] .settings-page {
          background: #f4f7fb;
          color: #172033;
        }

        html[data-theme="light"] .settings-sidebar {
          background: #ffffff;
          border-color: #e2e8f0;
        }

        html[data-theme="light"] .settings-card {
          background: #ffffff;
          border-color: #e2e8f0;
          box-shadow: 0 4px 18px rgba(15,23,42,0.04);
        }

        html[data-theme="light"] .settings-input {
          background: #f8fafc;
          color: #172033;
          border-color: #cbd5e1;
        }

        html[data-theme="light"] .settings-input:focus {
          border-color: #0891b2;
        }

        html[data-theme="light"] .settings-input::placeholder {
          color: #94a3b8;
        }

        html[data-theme="light"] .settings-label {
          color: #334155;
        }

        html[data-theme="light"] .settings-muted {
          color: #64748b;
        }

        html[data-theme="light"] .settings-subtle {
          color: #94a3b8;
        }

        html[data-theme="light"] .settings-nav {
          color: #64748b;
        }

        html[data-theme="light"] .settings-nav:hover {
          background: #f1f5f9;
          color: #0f172a;
        }

        html[data-theme="light"] .settings-nav.active {
          background: #ecfeff;
          color: #0891b2;
        }

        html[data-theme="light"] .settings-theme-option {
          background: #f8fafc;
          border-color: #e2e8f0;
          color: #172033;
        }

        html[data-theme="light"] .settings-theme-option:hover {
          border-color: #94a3b8;
        }

        html[data-theme="light"] .settings-theme-option.selected {
          background: #ecfeff;
          border-color: #0891b2;
        }

        html[data-theme="light"] .settings-divider {
          border-color: #e2e8f0;
        }

        @media (max-width: 767px) {
          .settings-sidebar {
            position: relative;
          }
        }
      `}</style>

      <aside className="settings-sidebar w-full border-r p-6 md:fixed md:inset-y-0 md:w-64 md:overflow-y-auto">
        <h1 className="mb-10 text-2xl font-bold">
          Skin<span className="text-cyan-400">AI</span>
        </h1>

        <p className="settings-subtle mb-5 text-xs uppercase tracking-widest">
          Workspace
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`settings-nav flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
                  item.name === "Settings" ? "active" : ""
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
          className="settings-divider mt-10 flex w-full items-center gap-3 border-t pt-8 text-red-400 hover:text-red-300"
        >
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:ml-64 md:p-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8">
            <p className="mb-2 text-sm text-cyan-500">ACCOUNT</p>
            <h2 className="text-3xl font-bold">Settings</h2>
            <p className="settings-muted mt-2">
              Manage your profile and account security.
            </p>
          </div>

          {message && (
            <div className="mb-6 rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-4 text-sm text-cyan-600">
              {message}
            </div>
          )}

          {/* Appearance Settings */}
          <section className="settings-card mb-7 p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-500">
                <Monitor size={23} />
              </div>

              <div>
                <h3 className="text-lg font-semibold">Appearance</h3>
                <p className="settings-subtle text-sm">
                  Customize how SkinAI looks on your device.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                aria-pressed={theme === "light"}
                onClick={() => changeTheme("light")}
                className={`settings-theme-option flex items-center gap-4 rounded-xl p-5 text-left ${
                  theme === "light" ? "selected" : ""
                }`}
              >
                <div className="rounded-xl bg-amber-400/10 p-3 text-amber-500">
                  <Sun size={24} />
                </div>

                <div>
                  <p className="font-semibold">Light Mode</p>
                  <p className="settings-muted mt-1 text-xs">
                    Clean and bright appearance
                  </p>
                </div>

                {theme === "light" && (
                  <span className="ml-auto text-xs font-semibold text-cyan-500">
                    Active
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-pressed={theme === "dark"}
                onClick={() => changeTheme("dark")}
                className={`settings-theme-option flex items-center gap-4 rounded-xl p-5 text-left ${
                  theme === "dark" ? "selected" : ""
                }`}
              >
                <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-500">
                  <Moon size={24} />
                </div>

                <div>
                  <p className="font-semibold">Dark Mode</p>
                  <p className="settings-muted mt-1 text-xs">
                    Comfortable dark appearance
                  </p>
                </div>

                {theme === "dark" && (
                  <span className="ml-auto text-xs font-semibold text-cyan-500">
                    Active
                  </span>
                )}
              </button>
            </div>

            <p className="settings-subtle mt-4 text-xs">
              Your selected appearance is saved automatically.
            </p>
          </section>

          {/* Profile Information */}
          <section className="settings-card mb-7 p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-500">
                <User size={23} />
              </div>

              <div>
                <h3 className="text-lg font-semibold">
                  Profile Information
                </h3>
                <p className="settings-subtle text-sm">
                  Update your personal details.
                </p>
              </div>
            </div>

            <form onSubmit={updateProfile} className="space-y-5">
              <div>
                <label className="settings-label">Full Name</label>

                <div className="flex items-center rounded-xl border border-slate-300/20 bg-transparent px-4">
                  <User size={18} className="settings-subtle shrink-0" />

                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="settings-input border-0 bg-transparent p-4"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div>
                <label className="settings-label">Email Address</label>

                <div className="flex items-center rounded-xl border border-slate-300/20 bg-transparent px-4">
                  <Mail size={18} className="settings-subtle shrink-0" />

                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="settings-input border-0 bg-transparent p-4"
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

          {/* Change Password */}
          <section className="settings-card mb-7 p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-500">
                <Lock size={23} />
              </div>

              <div>
                <h3 className="text-lg font-semibold">Change Password</h3>
                <p className="settings-subtle text-sm">
                  Keep your account secure.
                </p>
              </div>
            </div>

            <form onSubmit={updatePassword} className="space-y-5">
              {passwordFields.map((field) => (
                <div key={field.label}>
                  <label className="settings-label">
                    {field.label}
                  </label>

                  <input
                    required
                    type="password"
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    className="settings-input p-4"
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

          {/* Account Information */}
          <section className="settings-card p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-500">
                <ShieldCheck size={23} />
              </div>

              <div>
                <h3 className="font-semibold">Account Information</h3>
                <p className="settings-subtle text-sm">
                  Your SkinAI account is protected.
                </p>
              </div>

              <span className="ml-auto rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-500">
                Active
              </span>
            </div>
          </section>

          <p className="settings-subtle mt-10 text-center text-xs">
            SkinAI does not provide medical diagnosis. Consult a qualified
            dermatologist for medical advice.
          </p>
        </div>
      </main>
    </div>
  );
}
