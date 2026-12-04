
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
    <div className="min-h-screen bg-[#080d19] text-white md:flex">

      {/* Sidebar */}
      <aside className="w-full border-b border-white/10 bg-[#0d1423] p-5 md:fixed md:inset-y-0 md:left-0 md:w-64 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">
            Skin<span className="text-cyan-400">AI</span>
          </h1>
          <Menu className="text-slate-400 md:hidden" />
        </div>

        <p className="mb-5 mt-10 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Workspace
        </p>

        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => item.path && navigate(item.path)}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  item.active
                    ? "bg-cyan-400/10 text-cyan-400"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="mt-8 border-t border-white/10 pt-5">
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-400 hover:bg-red-500/10"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 p-5 md:ml-64 md:p-9 lg:p-12">

        {/* Header */}
        <header className="mb-10 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Your workspace</p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">
              Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="rounded-xl border border-white/10 p-3 text-slate-400 hover:text-white">
              <Bell size={19} />
            </button>

            <div className="flex items-center gap-3">
              <UserCircle size={34} className="text-cyan-400" />
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">
                  {user.name || "User"}
                </p>
                <p className="text-xs text-slate-500">Patient account</p>
              </div>
            </div>
          </div>
        </header>

        {/* Welcome */}
        <section className="mb-8 rounded-2xl border border-cyan-400/15 bg-gradient-to-r from-[#102b3d] to-[#11182a] p-7 md:p-9">
          <p className="text-sm text-cyan-300">WELCOME TO SKINAI</p>

          <h1 className="mt-3 text-2xl font-bold md:text-3xl">
            Hello, {user.name?.split(" ")[0] || "there"}!
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
            Monitor your skin health journey, explore educational resources,
            and access AI-assisted preliminary skin screening.
          </p>

          <button
            onClick={() => navigate("/analyze")}
            className="mt-6 flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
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
                className="rounded-2xl border border-white/10 bg-[#101827] p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">{item.title}</p>
                  <Icon size={20} className="text-cyan-400" />
                </div>

                <h3 className="mt-5 text-2xl font-bold">{item.value}</h3>
              </div>
            );
          })}
        </section>

        {/* Main sections */}
        <section className="grid gap-6 xl:grid-cols-3">

          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6 xl:col-span-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Recent Predictions</h3>
              <button
                onClick={() => navigate("/history")}
                className="text-sm text-cyan-400"
              >
                View history
              </button>
            </div>

            <div className="flex min-h-56 flex-col items-center justify-center text-center">
              <div className="rounded-2xl bg-cyan-400/10 p-4">
                <History size={28} className="text-cyan-400" />
              </div>

              <h4 className="mt-4 font-semibold">No predictions yet</h4>

              <p className="mt-2 max-w-sm text-sm text-slate-500">
                Your completed skin analyses will appear here.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
            <h3 className="text-lg font-semibold">Quick Actions</h3>

            <div className="mt-5 space-y-3">
              <button
                onClick={() => navigate("/analyze")}
                className="flex w-full items-center gap-3 rounded-xl bg-white/5 p-4 text-left hover:bg-white/10"
              >
                <Upload className="text-cyan-400" />
                <div>
                  <p className="text-sm font-medium">Upload Skin Image</p>
                  <p className="mt-1 text-xs text-slate-500">Start a new analysis</p>
                </div>
              </button>

              <button
                onClick={() => navigate("/resources")}
                className="flex w-full items-center gap-3 rounded-xl bg-white/5 p-4 text-left hover:bg-white/10"
              >
                <BookOpen className="text-cyan-400" />
                <div>
                  <p className="text-sm font-medium">Learn About Skin</p>
                  <p className="mt-1 text-xs text-slate-500">Explore educational resources</p>
                </div>
              </button>

              <button
                onClick={() => navigate("/appointments")}
                className="flex w-full items-center gap-3 rounded-xl bg-white/5 p-4 text-left hover:bg-white/10"
              >
                <CalendarDays className="text-cyan-400" />
                <div>
                  <p className="text-sm font-medium">Find a Dermatologist</p>
                  <p className="mt-1 text-xs text-slate-500">Explore consultation options</p>
                </div>
              </button>
            </div>
          </div>
        </section>

        <p className="mt-10 text-center text-xs text-slate-600">
          SkinAI provides educational screening information, not a medical diagnosis.
          Consult a qualified dermatologist for medical concerns.
        </p>

      </main>
    </div>
  );
}
