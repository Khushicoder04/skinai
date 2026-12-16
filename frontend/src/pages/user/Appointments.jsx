
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ScanFace,
  History,
  BookOpen,
  CalendarDays,
  Settings,
  LogOut,
  Plus,
  Clock3,
  UserRound,
  XCircle,
  RefreshCw,
} from "lucide-react";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/appointments`;

export default function Appointments() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    doctorName: "",
    appointmentDate: "",
    appointmentTime: "",
    consultationType: "Online",
  });

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Skin Analysis", icon: ScanFace, path: "/analyze" },
    { name: "History", icon: History, path: "/history" },
    { name: "Education", icon: BookOpen, path: "/resources" },
    { name: "Appointments", icon: CalendarDays, active: true },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const fetchAppointments = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load appointments.");
      }

      setAppointments(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to book appointment.");
      }

      setMessage("Appointment booked successfully.");
      setForm({
        doctorName: "",
        appointmentDate: "",
        appointmentTime: "",
        consultationType: "Online",
      });

      await fetchAppointments();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const cancelAppointment = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/${id}/cancel`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to cancel appointment.");
      }

      setMessage("Appointment cancelled successfully.");
      await fetchAppointments();
    } catch (err) {
      setError(err.message);
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const scheduledCount = appointments.filter(
    (item) => item.status === "Scheduled"
  ).length;

  return (
    <div className="appointments-page min-h-screen md:flex">
      <style>{`
        .appointments-page {
          min-height: 100vh;
          background: #080d19;
          color: #f8fafc;
          transition: background 0.25s ease, color 0.25s ease;
        }

        .appointments-sidebar {
          background: #0d1423;
          border-color: rgba(255,255,255,0.08);
        }

        .appointments-main {
          background: #080d19;
        }

        .appointments-card {
          background: #101827;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 18px;
        }

        .appointments-record {
          background: #080d19;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
        }

        .appointments-input {
          width: 100%;
          border: 1px solid rgba(255,255,255,0.12);
          background: #080d19;
          color: #f8fafc;
          border-radius: 12px;
          padding: 12px 16px;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          color-scheme: dark;
        }

        .appointments-input:focus {
          border-color: #22d3ee;
        }

        .appointments-input::placeholder {
          color: #64748b;
        }

        .appointments-label {
          display: block;
          margin-bottom: 8px;
          color: #cbd5e1;
          font-size: 14px;
        }

        .appointments-muted {
          color: #94a3b8;
        }

        .appointments-subtle {
          color: #64748b;
        }

        .appointments-nav {
          color: #94a3b8;
          transition: background 0.2s, color 0.2s;
        }

        .appointments-nav:hover {
          background: rgba(255,255,255,0.05);
          color: #f8fafc;
        }

        .appointments-nav.active {
          background: rgba(34,211,238,0.1);
          color: #22d3ee;
        }

        .appointments-refresh {
          color: #cbd5e1;
          border: 1px solid rgba(255,255,255,0.12);
          transition: background 0.2s;
        }

        .appointments-refresh:hover {
          background: rgba(255,255,255,0.06);
        }

        .appointments-divider {
          border-color: rgba(255,255,255,0.1);
        }

        .appointments-page button:disabled {
          cursor: not-allowed;
          opacity: 0.55;
        }

        html[data-theme="light"] .appointments-page {
          background: #f4f7fb;
          color: #172033;
        }

        html[data-theme="light"] .appointments-sidebar {
          background: #ffffff;
          border-color: #e2e8f0;
        }

        html[data-theme="light"] .appointments-main {
          background: #f4f7fb;
        }

        html[data-theme="light"] .appointments-card {
          background: #ffffff;
          border-color: #e2e8f0;
          box-shadow: 0 4px 18px rgba(15,23,42,0.04);
        }

        html[data-theme="light"] .appointments-record {
          background: #f8fafc;
          border-color: #e2e8f0;
        }

        html[data-theme="light"] .appointments-input {
          background: #ffffff;
          color: #172033;
          border-color: #cbd5e1;
          color-scheme: light;
        }

        html[data-theme="light"] .appointments-input:focus {
          border-color: #0891b2;
        }

        html[data-theme="light"] .appointments-input::placeholder {
          color: #94a3b8;
        }

        html[data-theme="light"] .appointments-label {
          color: #334155;
        }

        html[data-theme="light"] .appointments-muted {
          color: #64748b;
        }

        html[data-theme="light"] .appointments-subtle {
          color: #94a3b8;
        }

        html[data-theme="light"] .appointments-nav {
          color: #64748b;
        }

        html[data-theme="light"] .appointments-nav:hover {
          background: #f1f5f9;
          color: #0f172a;
        }

        html[data-theme="light"] .appointments-nav.active {
          background: #ecfeff;
          color: #0891b2;
        }

        html[data-theme="light"] .appointments-refresh {
          color: #475569;
          border-color: #cbd5e1;
        }

        html[data-theme="light"] .appointments-refresh:hover {
          background: #f1f5f9;
        }

        html[data-theme="light"] .appointments-divider {
          border-color: #e2e8f0;
        }

        html[data-theme="light"] .appointments-page input[type="date"],
        html[data-theme="light"] .appointments-page input[type="time"] {
          color-scheme: light;
        }

        @media (max-width: 767px) {
          .appointments-sidebar {
            position: relative;
          }
        }
      `}</style>

      <aside className="appointments-sidebar w-full border-b p-5 md:fixed md:inset-y-0 md:left-0 md:w-64 md:border-b-0 md:border-r">
        <h1 className="text-2xl font-bold">
          Skin<span className="text-cyan-400">AI</span>
        </h1>

        <p className="mb-5 mt-10 text-xs font-semibold uppercase tracking-widest appointments-subtle">
          Workspace
        </p>

        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => item.path && navigate(item.path)}
                className={`appointments-nav flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm ${
                  item.active ? "active" : ""
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="appointments-divider mt-8 border-t pt-5">
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-400 hover:bg-red-500/10"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      <main className="appointments-main min-h-screen flex-1 p-5 md:ml-64 md:p-9">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-cyan-500">SKINAI WORKSPACE</p>
            <h1 className="mt-2 text-2xl font-bold md:text-3xl">
              Appointments
            </h1>
            <p className="appointments-muted mt-2 text-sm">
              Manage your dermatologist consultation appointments.
            </p>
          </div>

          <div className="appointments-card px-4 py-3">
            <p className="appointments-subtle text-xs">Patient</p>
            <p className="mt-1 text-sm font-medium">
              {user.name || "User"}
            </p>
          </div>
        </header>

        <section className="mb-7 grid gap-4 sm:grid-cols-2">
          <div className="appointments-card p-6">
            <div className="flex items-center justify-between">
              <p className="appointments-muted text-sm">Total Appointments</p>
              <CalendarDays className="text-cyan-400" />
            </div>
            <h2 className="mt-4 text-3xl font-bold">
              {appointments.length}
            </h2>
          </div>

          <div className="appointments-card p-6">
            <div className="flex items-center justify-between">
              <p className="appointments-muted text-sm">Scheduled</p>
              <Clock3 className="text-cyan-400" />
            </div>
            <h2 className="mt-4 text-3xl font-bold">
              {scheduledCount}
            </h2>
          </div>
        </section>

        {message && (
          <div className="mb-5 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-500">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-500">
            {error}
          </div>
        )}

        <section className="appointments-card mb-8 p-6 md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-cyan-400/10 p-3">
              <Plus className="text-cyan-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Book an Appointment</h2>
              <p className="appointments-subtle text-sm">
                Enter your consultation details.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="appointments-label">
                Dermatologist Name
              </label>
              <input
                type="text"
                name="doctorName"
                value={form.doctorName}
                onChange={handleChange}
                placeholder="Enter dermatologist name"
                required
                className="appointments-input"
              />
            </div>

            <div>
              <label className="appointments-label">
                Consultation Type
              </label>
              <select
                name="consultationType"
                value={form.consultationType}
                onChange={handleChange}
                className="appointments-input"
              >
                <option value="Online">Online</option>
                <option value="In-Person">In-Person</option>
              </select>
            </div>

            <div>
              <label className="appointments-label">
                Appointment Date
              </label>
              <input
                type="date"
                name="appointmentDate"
                value={form.appointmentDate}
                onChange={handleChange}
                min={new Date().toLocaleDateString("en-CA")}
                required
                className="appointments-input"
              />
            </div>

            <div>
              <label className="appointments-label">
                Appointment Time
              </label>
              <input
                type="time"
                name="appointmentTime"
                value={form.appointmentTime}
                onChange={handleChange}
                required
                className="appointments-input"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50 md:col-span-2"
            >
              <Plus size={18} />
              {submitting ? "Booking..." : "Book Appointment"}
            </button>
          </form>
        </section>

        <section className="appointments-card p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">My Appointments</h2>
              <p className="appointments-subtle mt-1 text-sm">
                Your consultation records.
              </p>
            </div>

            <button
              onClick={fetchAppointments}
              className="appointments-refresh flex items-center gap-2 rounded-lg px-4 py-2 text-sm"
            >
              <RefreshCw size={15} />
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="appointments-muted py-10 text-center text-sm">
              Loading appointments...
            </p>
          ) : appointments.length === 0 ? (
            <div className="py-12 text-center">
              <CalendarDays
                size={35}
                className="appointments-subtle mx-auto"
              />
              <p className="mt-4 font-medium">No appointments yet</p>
              <p className="appointments-subtle mt-2 text-sm">
                Your booked appointments will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map((item) => (
                <div
                  key={item._id}
                  className="appointments-record p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <UserRound size={18} className="text-cyan-400" />
                        <h3 className="font-semibold">
                          {item.doctorName}
                        </h3>
                      </div>

                      <p className="appointments-muted mt-3 text-sm">
                        {formatDate(item.appointmentDate)}
                      </p>
                      <p className="appointments-muted mt-2 text-sm">
                        {item.appointmentTime} · {item.consultationType}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        item.status === "Scheduled"
                          ? "bg-green-500/10 text-green-500"
                          : "bg-red-500/10 text-red-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  {item.status === "Scheduled" && (
                    <button
                      onClick={() => cancelAppointment(item._id)}
                      className="mt-5 flex items-center gap-2 text-sm text-red-400 hover:text-red-300"
                    >
                      <XCircle size={16} />
                      Cancel Appointment
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <p className="appointments-subtle mt-8 text-center text-xs">
          SkinAI does not provide medical diagnosis. Consult a qualified
          dermatologist for medical advice.
        </p>
      </main>
    </div>
  );
}
