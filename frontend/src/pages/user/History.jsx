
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
    <>
      <style>{`
        .history-page {
          min-height: 100vh;
          background: #080d19;
          color: #f8fafc;
        }

        .history-sidebar {
          background: #0d1423;
          border-color: rgba(255,255,255,.10);
        }

        .history-main {
          background: #080d19;
          color: #f8fafc;
        }

        .history-heading { color: #f8fafc; }
        .history-muted { color: #94a3b8; }
        .history-subtle { color: #64748b; }

        .history-card {
          background: #101827;
          border: 1px solid rgba(255,255,255,.10);
          color: #f8fafc;
        }

        .history-record {
          background: #0d1423;
          border: 1px solid rgba(255,255,255,.10);
        }

        .history-chip {
          background: rgba(34,211,238,.10);
          color: #67e8f9;
        }

        .history-divider { border-color: rgba(255,255,255,.12); }

        .history-nav-item { color: #94a3b8; }
        .history-nav-item:hover {
          background: rgba(255,255,255,.06);
          color: white;
        }

        .history-nav-active {
          background: rgba(34,211,238,.12);
          color: #22d3ee;
        }

        .history-refresh {
          border: 1px solid rgba(255,255,255,.12);
          color: #22d3ee;
        }

        .history-refresh:hover { background: rgba(255,255,255,.06); }

        html[data-theme="light"] .history-page {
          background: #f5f8fc;
          color: #172033;
        }

        html[data-theme="light"] .history-sidebar {
          background: #ffffff;
          border-color: #e2e8f0;
          box-shadow: 2px 0 12px rgba(15,23,42,.04);
        }

        html[data-theme="light"] .history-main {
          background: #f5f8fc;
          color: #172033;
        }

        html[data-theme="light"] .history-heading { color: #172033; }
        html[data-theme="light"] .history-muted { color: #475569; }
        html[data-theme="light"] .history-subtle { color: #64748b; }

        html[data-theme="light"] .history-card {
          background: #ffffff;
          border-color: #e2e8f0;
          color: #172033;
          box-shadow: 0 3px 12px rgba(15,23,42,.035);
        }

        html[data-theme="light"] .history-record {
          background: #f8fafc;
          border-color: #e2e8f0;
        }

        html[data-theme="light"] .history-chip {
          background: #e0f7fc;
          color: #087c99;
        }

        html[data-theme="light"] .history-divider { border-color: #e2e8f0; }

        html[data-theme="light"] .history-nav-item { color: #475569; }
        html[data-theme="light"] .history-nav-item:hover {
          background: #f1f5f9;
          color: #0f172a;
        }

        html[data-theme="light"] .history-nav-active {
          background: #e0f7fc;
          color: #0891b2;
        }

        html[data-theme="light"] .history-refresh {
          border-color: #cbd5e1;
          color: #0891b2;
        }

        html[data-theme="light"] .history-refresh:hover {
          background: #f1f5f9;
        }
      `}</style>

      <div className="history-page md:flex">
        <aside className="history-sidebar w-full border-b p-5 md:fixed md:inset-y-0 md:left-0 md:w-64 md:border-b-0 md:border-r">
          <h1 className="history-heading text-2xl font-bold">
            Skin<span className="text-cyan-500">AI</span>
          </h1>

          <p className="history-subtle mb-5 mt-10 text-xs font-semibold uppercase tracking-widest">
            Workspace
          </p>

          <nav className="flex gap-2 overflow-x-auto md:flex-col">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`history-nav-item flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                    item.name === "History" ? "history-nav-active" : ""
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="history-divider mt-8 border-t pt-5">
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-500 hover:bg-red-500/10"
            >
              <LogOut size={19} />
              Logout
            </button>
          </div>
        </aside>

        <main className="history-main min-w-0 flex-1 p-5 md:ml-64 md:p-9 lg:p-12">
          <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="history-muted text-sm">Your activity</p>
              <h2 className="history-heading mt-2 text-3xl font-bold">
                Analysis History
              </h2>
              <p className="history-muted mt-2 text-sm">
                View your previously completed skin analyses.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 sm:flex">
                <UserCircle size={30} className="text-cyan-500" />
                <span className="history-muted text-sm">
                  {user.name || "User"}
                </span>
              </div>

              <button
                onClick={fetchHistory}
                disabled={loading}
                className="history-refresh flex items-center gap-2 rounded-xl px-4 py-3 text-sm transition disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>
          </header>

          <section className="mb-8 grid gap-4 sm:grid-cols-2">
            <div className="history-card rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <p className="history-muted text-sm">Total Analyses</p>
                <Activity className="text-cyan-500" />
              </div>
              <h3 className="history-heading mt-5 text-3xl font-bold">
                {predictions.length}
              </h3>
            </div>

            <div className="history-card rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <p className="history-muted text-sm">Latest Analysis</p>
                <Clock3 className="text-cyan-500" />
              </div>
              <h3 className="history-heading mt-5 text-lg font-bold">
                {predictions.length
                  ? formatDate(predictions[0].createdAt)
                  : "Not yet"}
              </h3>
            </div>
          </section>

          <section className="history-card rounded-2xl p-6">
            <div className="mb-6">
              <h3 className="history-heading text-lg font-semibold">
                Previous Predictions
              </h3>
              <p className="history-muted mt-1 text-sm">
                Your saved analysis records.
              </p>
            </div>

            {loading ? (
              <div className="history-muted py-16 text-center">
                Loading your history...
              </div>
            ) : error ? (
              <div className="py-12 text-center">
                <p className="text-red-500">{error}</p>
                <button
                  onClick={fetchHistory}
                  className="mt-4 rounded-xl bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
                >
                  Try Again
                </button>
              </div>
            ) : predictions.length === 0 ? (
              <div className="py-16 text-center">
                <HistoryIcon
                  size={38}
                  className="mx-auto text-cyan-500"
                />
                <h4 className="history-heading mt-4 font-semibold">
                  No analysis history yet
                </h4>
                <p className="history-muted mt-2 text-sm">
                  Your completed analyses will appear here.
                </p>
                <button
                  onClick={() => navigate("/analyze")}
                  className="mt-6 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
                >
                  Start Skin Analysis
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {predictions.map((item) => (
                  <article
                    key={item._id}
                    className="history-record rounded-xl p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="history-subtle text-xs uppercase tracking-wider">
                          Predicted Class
                        </p>
                        <h4 className="mt-2 text-xl font-bold capitalize text-cyan-600">
                          {item.prediction}
                        </h4>
                      </div>

                      <span className="history-chip rounded-lg px-3 py-2 text-xs">
                        Experimental Result
                      </span>
                    </div>

                    <p className="history-muted mt-4 text-sm">
                      {item.fileName || "Uploaded image"}
                    </p>

                    <p className="history-subtle mt-2 text-xs">
                      {formatDate(item.createdAt)}
                    </p>

                    {item.model_scores &&
                      Object.keys(item.model_scores).length > 0 && (
                        <div className="history-divider mt-5 border-t pt-4">
                          <p className="history-heading mb-3 text-sm font-medium">
                            Model Scores
                          </p>

                          <div className="grid gap-3 sm:grid-cols-2">
                            {Object.entries(item.model_scores).map(
                              ([name, score]) => (
                                <div
                                  key={name}
                                  className="flex justify-between gap-3 text-sm"
                                >
                                  <span className="history-muted capitalize">
                                    {name.replaceAll("_", " ")}
                                  </span>
                                  <span className="font-semibold text-cyan-600">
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

          <p className="history-subtle mt-8 text-center text-xs leading-6">
            SkinAI provides experimental screening information, not a medical
            diagnosis. Model scores are not medically validated confidence
            values. Consult a qualified dermatologist for medical concerns.
          </p>
        </main>
      </div>
    </>
  );
}
