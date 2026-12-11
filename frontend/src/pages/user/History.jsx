
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ScanFace,
  History as HistoryIcon,
  BookOpen,
  CalendarDays,
  Settings,
  LogOut,
  UserCircle,
  Clock3,
  RefreshCw,
  Activity,
} from "lucide-react";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/predictions`;

export default function History() {
  const navigate = useNavigate();
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const fetchHistory = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load history.");
      }

      setPredictions(data.data || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Skin Analysis", icon: ScanFace, path: "/analyze" },
    { name: "History", icon: HistoryIcon, path: "/history" },
    { name: "Education", icon: BookOpen, path: "/resources" },
    { name: "Appointments", icon: CalendarDays, path: "/appointments" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="min-h-screen bg-[#080d19] text-white md:flex">
      <aside className="w-full border-b border-white/10 bg-[#0d1423] p-5 md:fixed md:inset-y-0 md:left-0 md:w-64 md:border-b-0 md:border-r">
        <h1 className="text-2xl font-bold">
          Skin<span className="text-cyan-400">AI</span>
        </h1>

        <p className="mb-5 mt-10 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Workspace
        </p>

        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  item.name === "History"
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

      <main className="min-w-0 flex-1 p-5 md:ml-64 md:p-9 lg:p-12">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Your activity</p>
            <h2 className="mt-2 text-3xl font-bold">Analysis History</h2>
            <p className="mt-2 text-sm text-slate-500">
              View your previously completed skin analyses.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <UserCircle size={30} className="text-cyan-400" />
              <span className="text-sm text-slate-300">
                {user.name || "User"}
              </span>
            </div>

            <button
              onClick={fetchHistory}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-cyan-400 hover:bg-white/5 disabled:opacity-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </header>

        <section className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">Total Analyses</p>
              <Activity className="text-cyan-400" />
            </div>
            <h3 className="mt-5 text-3xl font-bold">
              {predictions.length}
            </h3>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">Latest Analysis</p>
              <Clock3 className="text-cyan-400" />
            </div>
            <h3 className="mt-5 text-lg font-bold">
              {predictions.length
                ? formatDate(predictions[0].createdAt)
                : "Not yet"}
            </h3>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#101827] p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold">Previous Predictions</h3>
            <p className="mt-1 text-sm text-slate-500">
              Your saved analysis records.
            </p>
          </div>

          {loading ? (
            <div className="py-16 text-center text-slate-400">
              Loading your history...
            </div>
          ) : error ? (
            <div className="py-12 text-center">
              <p className="text-red-400">{error}</p>
              <button
                onClick={fetchHistory}
                className="mt-4 rounded-xl bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950"
              >
                Try Again
              </button>
            </div>
          ) : predictions.length === 0 ? (
            <div className="py-16 text-center">
              <HistoryIcon size={38} className="mx-auto text-cyan-400" />
              <h4 className="mt-4 font-semibold">No analysis history yet</h4>
              <p className="mt-2 text-sm text-slate-500">
                Your completed analyses will appear here.
              </p>
              <button
                onClick={() => navigate("/analyze")}
                className="mt-6 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
              >
                Start Skin Analysis
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {predictions.map((item) => (
                <article
                  key={item._id}
                  className="rounded-xl border border-white/10 bg-[#0d1423] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-500">
                        Predicted Class
                      </p>
                      <h4 className="mt-2 text-xl font-bold capitalize text-cyan-400">
                        {item.prediction}
                      </h4>
                    </div>

                    <span className="rounded-lg bg-cyan-400/10 px-3 py-2 text-xs text-cyan-300">
                      Experimental Result
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-slate-400">
                    {item.fileName || "Uploaded image"}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    {formatDate(item.createdAt)}
                  </p>

                  {item.model_scores &&
                    Object.keys(item.model_scores).length > 0 && (
                      <div className="mt-5 border-t border-white/10 pt-4">
                        <p className="mb-3 text-sm font-medium text-slate-300">
                          Model Scores
                        </p>

                        <div className="grid gap-3 sm:grid-cols-2">
                          {Object.entries(item.model_scores).map(
                            ([name, score]) => (
                              <div
                                key={name}
                                className="flex justify-between gap-3 text-sm"
                              >
                                <span className="capitalize text-slate-400">
                                  {name.replaceAll("_", " ")}
                                </span>
                                <span className="font-semibold text-cyan-400">
                                  {Number(score).toFixed(2)}%
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                </article>
              ))}
            </div>
          )}
        </section>

        <p className="mt-8 text-center text-xs leading-6 text-slate-600">
          SkinAI provides experimental screening information, not a medical
          diagnosis. Model scores are not medically validated confidence
          values. Consult a qualified dermatologist for medical concerns.
        </p>
      </main>
    </div>
  );
}
