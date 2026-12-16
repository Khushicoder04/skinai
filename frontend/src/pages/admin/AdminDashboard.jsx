
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  Star,
  MessageSquare,
  Users,
  RefreshCw,
  Search,
  LogOut,
  ShieldCheck,
  CalendarDays,
  AlertCircle,
  LoaderCircle,
  LayoutDashboard,
} from "lucide-react";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

function AdminDashboard() {
  const navigate = useNavigate();

  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");

  const fetchFeedback = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/api/feedback`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (response.status === 401 || response.status === 403) {
        throw new Error(
          result.message || "You are not authorized to access this dashboard."
        );
      }

      if (!response.ok) {
        throw new Error(result.message || "Unable to load feedback.");
      }

      setFeedback(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to the SkinAI backend. Please check your connection."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  const stats = useMemo(() => {
    const total = feedback.length;

    const average = total
      ? feedback.reduce((sum, item) => sum + Number(item.rating || 0), 0) /
        total
      : 0;

    const fiveStar = feedback.filter(
      (item) => Number(item.rating) === 5
    ).length;

    const uniqueUsers = new Set(
      feedback.map((item) => item.user?._id).filter(Boolean)
    ).size;

    return {
      total,
      average: average.toFixed(1),
      fiveStar,
      uniqueUsers,
    };
  }, [feedback]);

  const filteredFeedback = useMemo(() => {
    return feedback.filter((item) => {
      const userName = item.user?.name || "";
      const email = item.user?.email || "";
      const comment = item.comment || "";
      const prediction = item.prediction || "";

      const searchText =
        `${userName} ${email} ${comment} ${prediction}`.toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesRating =
        ratingFilter === "all" ||
        Number(item.rating) === Number(ratingFilter);

      return matchesSearch && matchesRating;
    });
  }, [feedback, search, ratingFilter]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <style>{`
        .admin-page {
          min-height: 100vh;
          background: #080d19;
          color: #f8fafc;
        }

        .admin-card {
          background: #101827;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 16px;
        }

        .admin-muted {
          color: #94a3b8;
        }

        .admin-input {
          background: #0b1220;
          border: 1px solid rgba(255,255,255,.12);
          color: #f8fafc;
        }

        .admin-table-row {
          border-bottom: 1px solid rgba(255,255,255,.08);
        }

        html[data-theme="light"] .admin-page {
          background: #f5f8fc;
          color: #172033;
        }

        html[data-theme="light"] .admin-card {
          background: #ffffff;
          border-color: #e2e8f0;
          box-shadow: 0 3px 12px rgba(15,23,42,.035);
        }

        html[data-theme="light"] .admin-muted {
          color: #64748b;
        }

        html[data-theme="light"] .admin-input {
          background: #f8fafc;
          border-color: #cbd5e1;
          color: #172033;
        }

        html[data-theme="light"] .admin-table-row {
          border-color: #e2e8f0;
        }
      `}</style>

      <div className="admin-page">
        {/* Header */}
        <header className="border-b border-white/10 px-5 py-5 md:px-9">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-cyan-400/10 p-3">
                <ShieldCheck className="text-cyan-400" size={25} />
              </div>

              <div>
                <h1 className="text-xl font-bold md:text-2xl">
                  SkinAI Admin
                </h1>
                <p className="admin-muted text-xs">
                  Platform management dashboard
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-2 text-xs text-emerald-500 sm:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Admin Panel
              </span>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm transition hover:bg-red-500/10 hover:text-red-500"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-5 py-8 md:px-9">
          {/* Page heading */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm text-cyan-500">
                <LayoutDashboard size={17} />
                ADMINISTRATION
              </div>

              <h2 className="text-3xl font-bold">
                Dashboard Overview
              </h2>

              <p className="admin-muted mt-2 text-sm">
                Monitor user feedback and application experience.
              </p>
            </div>

            <button
              onClick={fetchFeedback}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {/* Statistics */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={<MessageSquare size={22} />}
              label="Total Feedback"
              value={stats.total}
            />

            <StatCard
              icon={<Star size={22} />}
              label="Average Rating"
              value={`${stats.average}/5`}
            />

            <StatCard
              icon={<Users size={22} />}
              label="Feedback Users"
              value={stats.uniqueUsers}
            />

            <StatCard
              icon={<Activity size={22} />}
              label="Five Star Reviews"
              value={stats.fiveStar}
            />
          </div>

          {/* Feedback Section */}
          <section className="admin-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5 md:p-6">
              <div>
                <h3 className="text-lg font-bold">
                  User Feedback
                </h3>

                <p className="admin-muted mt-1 text-sm">
                  View ratings and comments submitted by users.
                </p>
              </div>

              <span className="rounded-full bg-cyan-400/10 px-3 py-2 text-xs font-medium text-cyan-500">
                {filteredFeedback.length} Results
              </span>
            </div>

            {/* Search and filter */}
            <div className="flex flex-col gap-3 p-5 md:flex-row">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="admin-muted absolute left-3 top-1/2 -translate-y-1/2"
                />

                <input
                  type="text"
                  placeholder="Search name, email, comment or prediction..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="admin-input w-full rounded-xl py-3 pl-10 pr-4 text-sm outline-none focus:border-cyan-400"
                />
              </div>

              <select
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
                className="admin-input rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>

            {/* Loading */}
            {loading && (
              <div className="admin-muted flex flex-col items-center justify-center gap-3 py-16">
                <LoaderCircle
                  size={30}
                  className="animate-spin text-cyan-500"
                />
                <p className="text-sm">Loading feedback...</p>
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="m-5 flex flex-col items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-center">
                <AlertCircle className="text-red-500" size={28} />
                <p className="text-sm text-red-500">{error}</p>

                <button
                  onClick={fetchFeedback}
                  className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Feedback list */}
            {!loading && !error && (
              <div className="overflow-x-auto">
                {filteredFeedback.length === 0 ? (
                  <div className="admin-muted flex flex-col items-center justify-center py-16 text-center">
                    <MessageSquare size={35} className="mb-3 opacity-40" />

                    <p className="font-medium">
                      No feedback found
                    </p>

                    <p className="mt-1 text-xs">
                      Feedback submitted by users will appear here.
                    </p>
                  </div>
                ) : (
                  <table className="w-full min-w-[700px] text-left">
                    <thead>
                      <tr className="admin-muted bg-white/[0.02] text-xs uppercase tracking-wider">
                        <th className="px-5 py-4">User</th>
                        <th className="px-5 py-4">Rating</th>
                        <th className="px-5 py-4">Comment</th>
                        <th className="px-5 py-4">Prediction</th>
                        <th className="px-5 py-4">Date</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredFeedback.map((item) => (
                        <tr
                          key={item._id}
                          className="admin-table-row transition hover:bg-cyan-400/[0.03]"
                        >
                          <td className="px-5 py-5">
                            <p className="text-sm font-semibold">
                              {item.user?.name || "Unknown User"}
                            </p>

                            <p className="admin-muted mt-1 text-xs">
                              {item.user?.email || "No email"}
                            </p>
                          </td>

                          <td className="px-5 py-5">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  size={14}
                                  fill={
                                    star <= Number(item.rating)
                                      ? "#f59e0b"
                                      : "none"
                                  }
                                  color={
                                    star <= Number(item.rating)
                                      ? "#f59e0b"
                                      : "#94a3b8"
                                  }
                                />
                              ))}
                            </div>

                            <p className="admin-muted mt-1 text-xs">
                              {item.rating}/5
                            </p>
                          </td>

                          <td className="max-w-xs whitespace-normal px-5 py-5 text-sm leading-6">
                            {item.comment}
                          </td>

                          <td className="px-5 py-5 text-sm capitalize">
                            {item.prediction
                              ? item.prediction.replaceAll("_", " ")
                              : "Not provided"}
                          </td>

                          <td className="px-5 py-5">
                            <div className="admin-muted flex items-center gap-2 text-xs">
                              <CalendarDays size={14} />
                              {formatDate(item.createdAt)}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </section>

          <p className="admin-muted mt-5 text-center text-xs">
            SkinAI Admin Panel · Feedback management
          </p>
        </main>
      </div>
    </>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="admin-card p-5">
      <div className="mb-4 inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-500">
        {icon}
      </div>

      <p className="admin-muted text-sm">{label}</p>

      <h3 className="mt-2 text-2xl font-bold">{value}</h3>
    </div>
  );
}

export default AdminDashboard;
