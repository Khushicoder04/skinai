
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

      <main className="min-h-screen flex-1 p-5 md:ml-64 md:p-9">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-cyan-400">SKINAI WORKSPACE</p>
            <h1 className="mt-2 text-2xl font-bold md:text-3xl">
              Appointments
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Manage your dermatologist consultation appointments.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101827] px-4 py-3">
            <p className="text-xs text-slate-500">Patient</p>
            <p className="mt-1 text-sm font-medium">
              {user.name || "User"}
            </p>
          </div>
        </header>

        <section className="mb-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">Total Appointments</p>
              <CalendarDays className="text-cyan-400" />
            </div>
            <h2 className="mt-4 text-3xl font-bold">
              {appointments.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">Scheduled</p>
              <Clock3 className="text-cyan-400" />
            </div>
            <h2 className="mt-4 text-3xl font-bold">
              {scheduledCount}
            </h2>
          </div>
        </section>

        {message && (
          <div className="mb-5 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-400">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <section className="mb-8 rounded-2xl border border-white/10 bg-[#101827] p-6 md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-cyan-400/10 p-3">
              <Plus className="text-cyan-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Book an Appointment</h2>
              <p className="text-sm text-slate-500">
                Enter your consultation details.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Dermatologist Name
              </label>
              <input
                type="text"
                name="doctorName"
                value={form.doctorName}
                onChange={handleChange}
                placeholder="Enter dermatologist name"
                required
                className="w-full rounded-xl border border-white/10 bg-[#080d19] px-4 py-3 text-sm outline-none transition focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Consultation Type
              </label>
              <select
                name="consultationType"
                value={form.consultationType}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-[#080d19] px-4 py-3 text-sm outline-none focus:border-cyan-400"
              >
                <option value="Online">Online</option>
                <option value="In-Person">In-Person</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Appointment Date
              </label>
              <input
                type="date"
                name="appointmentDate"
                value={form.appointmentDate}
                onChange={handleChange}
                min={new Date().toLocaleDateString("en-CA")}
                required
                className="w-full rounded-xl border border-white/10 bg-[#080d19] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Appointment Time
              </label>
              <input
                type="time"
                name="appointmentTime"
                value={form.appointmentTime}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-white/10 bg-[#080d19] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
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

        <section className="rounded-2xl border border-white/10 bg-[#101827] p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">My Appointments</h2>
              <p className="mt-1 text-sm text-slate-500">
                Your consultation records.
              </p>
            </div>

            <button
              onClick={fetchAppointments}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
            >
              <RefreshCw size={15} />
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="py-10 text-center text-sm text-slate-400">
              Loading appointments...
            </p>
          ) : appointments.length === 0 ? (
            <div className="py-12 text-center">
              <CalendarDays size={35} className="mx-auto text-slate-600" />
              <p className="mt-4 font-medium">No appointments yet</p>
              <p className="mt-2 text-sm text-slate-500">
                Your booked appointments will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map((item) => (
                <div
                  key={item._id}
                  className="rounded-xl border border-white/10 bg-[#080d19] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <UserRound size={18} className="text-cyan-400" />
                        <h3 className="font-semibold">{item.doctorName}</h3>
                      </div>

                      <p className="mt-3 text-sm text-slate-400">
                        {formatDate(item.appointmentDate)}
                      </p>
                      <p className="mt-2 text-sm text-slate-400">
                        {item.appointmentTime} · {item.consultationType}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        item.status === "Scheduled"
                          ? "bg-green-500/10 text-green-400"
                          : "bg-red-500/10 text-red-400"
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

        <p className="mt-8 text-center text-xs text-slate-600">
          SkinAI does not provide medical diagnosis. Consult a qualified
          dermatologist for medical advice.
        </p>
      </main>
    </div>
  );
}
