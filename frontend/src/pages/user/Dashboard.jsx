
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ScanFace,
  History,
  BookOpen,
  CalendarDays,
  Settings,
  LogOut,
  Bell,
  UserCircle,
  ArrowUpRight,
  Upload,
  ShieldCheck,
  Activity,
  Clock3,
  Menu,
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, active: true },
    { name: "Skin Analysis", icon: ScanFace, path: "/analyze" },
    { name: "History", icon: History, path: "/history" },
    { name: "Education", icon: BookOpen, path: "/resources" },
    { name: "Appointments", icon: CalendarDays, path: "/appointments" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <>
      <style>{`
        .dashboard-page {
          min-height: 100vh;
          background: #080d19;
          color: #f8fafc;
        }

        .dashboard-sidebar {
          background: #0d1423;
          border-color: rgba(255,255,255,.10);
        }

        .dashboard-main {
          background: #080d19;
          color: #f8fafc;
        }

        .dashboard-card {
          background: #101827;
          border: 1px solid rgba(255,255,255,.10);
          color: #f8fafc;
        }

        .dashboard-heading { color: #f8fafc; }
        .dashboard-muted { color: #94a3b8; }
        .dashboard-subtle { color: #64748b; }

        .dashboard-welcome {
          background: linear-gradient(110deg, #102b3d, #11182a);
          border: 1px solid rgba(34,211,238,.18);
        }

        .dashboard-action {
          background: rgba(255,255,255,.05);
        }

        .dashboard-action:hover {
          background: rgba(255,255,255,.10);
        }

        .dashboard-nav { color: #94a3b8; }
        .dashboard-nav:hover {
          background: rgba(255,255,255,.06);
          color: white;
        }

        .dashboard-nav-active {
          background: rgba(34,211,238,.12);
          color: #22d3ee;
        }

        .dashboard-divider { border-color: rgba(255,255,255,.10); }

        html[data-theme="light"] .dashboard-page {
          background: #f5f8fc;
          color: #172033;
        }

        html[data-theme="light"] .dashboard-sidebar {
          background: #ffffff;
          border-color: #e2e8f0;
          box-shadow: 2px 0 12px rgba(15,23,42,.04);
        }

        html[data-theme="light"] .dashboard-main {
          background: #f5f8fc;
          color: #172033;
        }

        html[data-theme="light"] .dashboard-card {
          background: #ffffff;
          border-color: #e2e8f0;
          color: #172033;
          box-shadow: 0 3px 12px rgba(15,23,42,.035);
        }

        html[data-theme="light"] .dashboard-heading { color: #172033; }
        html[data-theme="light"] .dashboard-muted { color: #475569; }
        html[data-theme="light"] .dashboard-subtle { color: #64748b; }

        html[data-theme="light"] .dashboard-welcome {
          background: linear-gradient(110deg, #e0f7fc, #eff6ff);
          border-color: #bae6fd;
        }

        html[data-theme="light"] .dashboard-action {
          background: #f1f5f9;
        }

        html[data-theme="light"] .dashboard-action:hover {
          background: #e2e8f0;
        }

        html[data-theme="light"] .dashboard-nav { color: #475569; }
        html[data-theme="light"] .dashboard-nav:hover {
          background: #f1f5f9;
          color: #0f172a;
        }

        html[data-theme="light"] .dashboard-nav-active {
          background: #e0f7fc;
          color: #0891b2;
        }

        html[data-theme="light"] .dashboard-divider {
          border-color: #e2e8f0;
        }

        html[data-theme="light"] .dashboard-bell {
          background: #ffffff;
          border-color: #e2e8f0;
          color: #475569;
        }
      `}</style>

      <div className="dashboard-page md:flex">

        {/* Sidebar */}
        <aside className="dashboard-sidebar w-full border-b p-5 md:fixed md:inset-y-0 md:left-0 md:w-64 md:border-b-0 md:border-r">
          <div className="flex items-center justify-between">
            <h1 className="dashboard-heading text-2xl font-bold">
              Skin<span className="text-cyan-500">AI</span>
            </h1>
            <Menu className="dashboard-muted md:hidden" />
          </div>

          <p className="dashboard-subtle mb-5 mt-10 text-xs font-semibold uppercase tracking-widest">
            Workspace
          </p>

          <nav className="flex gap-2 overflow-x-auto md:flex-col">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => item.path && navigate(item.path)}
                  className={`dashboard-nav flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                    item.active ? "dashboard-nav-active" : ""
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="dashboard-divider mt-8 border-t pt-5">
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-500 hover:bg-red-500/10"
            >
              <LogOut size={19} />
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="dashboard-main min-w-0 flex-1 p-5 md:ml-64 md:p-9 lg:p-12">

          {/* Header */}
          <header className="mb-10 flex items-center justify-between gap-4">
            <div>
              <p className="dashboard-muted text-sm">
                Your workspace
              </p>
              <h2 className="dashboard-heading mt-2 text-2xl font-bold md:text-3xl">
                Dashboard
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <button className="dashboard-bell rounded-xl border border-white/10 bg-[#101827] p-3 text-slate-400 transition hover:text-cyan-500">
                <Bell size={19} />
              </button>

              <div className="flex items-center gap-3">
                <UserCircle size={34} className="text-cyan-500" />
                <div className="hidden sm:block">
                  <p className="dashboard-heading text-sm font-semibold">
                    {user.name || "User"}
                  </p>
                  <p className="dashboard-subtle text-xs">
                    Patient account
                  </p>
                </div>
              </div>
            </div>
          </header>

          {/* Welcome */}
          <section className="dashboard-welcome mb-8 rounded-2xl p-7 md:p-9">
            <p className="text-sm text-cyan-600">
              WELCOME TO SKINAI
            </p>

            <h1 className="dashboard-heading mt-3 text-2xl font-bold md:text-3xl">
              Hello, {user.name?.split(" ")[0] || "there"}!
            </h1>

            <p className="dashboard-muted mt-3 max-w-xl text-sm leading-7">
              Monitor your skin health journey, explore educational resources,
              and access AI-assisted preliminary skin screening.
            </p>

            <button
              onClick={() => navigate("/analyze")}
              className="mt-6 flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              <ScanFace size={18} />
              Start Skin Analysis
              <ArrowUpRight size={17} />
            </button>
          </section>

          {/* Statistics */}
          <section className="mb-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              { title: "Total Analyses", value: "0", icon: Activity },
              { title: "Last Analysis", value: "Not yet", icon: Clock3 },
              { title: "Account Status", value: "Active", icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="dashboard-card rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between">
                    <p className="dashboard-muted text-sm">
                      {item.title}
                    </p>
                    <Icon size={20} className="text-cyan-500" />
                  </div>

                  <h3 className="dashboard-heading mt-5 text-2xl font-bold">
                    {item.value}
                  </h3>
                </div>
              );
            })}
          </section>

          {/* Main Sections */}
          <section className="grid gap-6 xl:grid-cols-3">

            {/* Recent Predictions */}
            <div className="dashboard-card rounded-2xl p-6 xl:col-span-2">
              <div className="flex items-center justify-between">
                <h3 className="dashboard-heading text-lg font-semibold">
                  Recent Predictions
                </h3>

                <button
                  onClick={() => navigate("/history")}
                  className="text-sm text-cyan-600 hover:text-cyan-700"
                >
                  View history
                </button>
              </div>

              <div className="flex min-h-56 flex-col items-center justify-center text-center">
                <div className="rounded-2xl bg-cyan-500/10 p-4">
                  <History size={28} className="text-cyan-500" />
                </div>

                <h4 className="dashboard-heading mt-4 font-semibold">
                  No predictions yet
                </h4>

                <p className="dashboard-muted mt-2 max-w-sm text-sm">
                  Your completed skin analyses will appear here.
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="dashboard-card rounded-2xl p-6">
              <h3 className="dashboard-heading text-lg font-semibold">
                Quick Actions
              </h3>

              <div className="mt-5 space-y-3">
                <button
                  onClick={() => navigate("/analyze")}
                  className="dashboard-action flex w-full items-center gap-3 rounded-xl p-4 text-left transition"
                >
                  <Upload className="text-cyan-500" />
                  <div>
                    <p className="dashboard-heading text-sm font-medium">
                      Upload Skin Image
                    </p>
                    <p className="dashboard-muted mt-1 text-xs">
                      Start a new analysis
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => navigate("/resources")}
                  className="dashboard-action flex w-full items-center gap-3 rounded-xl p-4 text-left transition"
                >
                  <BookOpen className="text-cyan-500" />
                  <div>
                    <p className="dashboard-heading text-sm font-medium">
                      Learn About Skin
                    </p>
                    <p className="dashboard-muted mt-1 text-xs">
                      Explore educational resources
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => navigate("/appointments")}
                  className="dashboard-action flex w-full items-center gap-3 rounded-xl p-4 text-left transition"
                >
                  <CalendarDays className="text-cyan-500" />
                  <div>
                    <p className="dashboard-heading text-sm font-medium">
                      Find a Dermatologist
                    </p>
                    <p className="dashboard-muted mt-1 text-xs">
                      Explore consultation options
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </section>

          <p className="dashboard-subtle mt-10 text-center text-xs">
            SkinAI provides educational screening information, not a medical diagnosis.
            Consult a qualified dermatologist for medical concerns.
          </p>
        </main>
      </div>
    </>
  );
}
