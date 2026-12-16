
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ScanFace,
  History,
  BookOpen,
  CalendarDays,
  Settings,
  LogOut,
  UserCircle,
  ShieldCheck,
  Sun,
  Droplets,
  HeartPulse,
  AlertCircle,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const conditions = [
  {
    name: "Acne",
    category: "Common Skin Condition",
    description:
      "Acne develops when hair follicles become clogged with oil and dead skin cells.",
    symptoms: ["Pimples", "Blackheads", "Whiteheads", "Inflamed spots"],
    tips: ["Cleanse gently", "Avoid picking pimples", "Use non-comedogenic products"],
  },
  {
    name: "Hyperpigmentation",
    category: "Skin Pigmentation",
    description:
      "Hyperpigmentation causes some areas of skin to appear darker than the surrounding skin.",
    symptoms: ["Dark patches", "Uneven skin tone", "Dark spots"],
    tips: ["Use sunscreen", "Avoid harsh skin products", "Follow gentle skincare"],
  },
  {
    name: "Vitiligo",
    category: "Pigmentation Disorder",
    description:
      "Vitiligo is a condition in which areas of skin lose their natural pigment.",
    symptoms: ["White patches", "Loss of skin colour", "Patches that may spread"],
    tips: ["Protect affected skin from sunburn", "Avoid skin injuries", "Seek dermatologist advice"],
  },
  {
    name: "Nail Psoriasis",
    category: "Nail Condition",
    description:
      "Nail psoriasis can affect fingernails and toenails, causing visible changes.",
    symptoms: ["Small nail pits", "Nail discolouration", "Thickened nails", "Nail separation"],
    tips: ["Keep nails trimmed", "Avoid nail injuries", "Consult a dermatologist"],
  },
  {
    name: "SJS-TEN",
    category: "Serious Skin Reaction",
    description:
      "Stevens-Johnson syndrome and toxic epidermal necrolysis are rare, serious reactions that can cause skin damage.",
    symptoms: ["Painful rash", "Blisters", "Skin peeling", "Mouth or eye sores"],
    tips: ["Seek emergency medical care for suspected symptoms", "Do not delay medical attention"],
  },
];

const skincareTips = [
  {
    icon: Droplets,
    title: "Gentle Cleansing",
    description: "Use a mild cleanser and avoid excessive washing or scrubbing.",
  },
  {
    icon: Sun,
    title: "Sun Protection",
    description: "Use broad-spectrum sunscreen and protect your skin from excessive sun exposure.",
  },
  {
    icon: HeartPulse,
    title: "Healthy Routine",
    description: "Maintain a consistent skincare routine and avoid products that irritate your skin.",
  },
  {
    icon: ShieldCheck,
    title: "Avoid Picking",
    description: "Avoid scratching, squeezing or picking skin spots and lesions.",
  },
];

export default function Education() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Skin Analysis", icon: ScanFace, path: "/analyze" },
    { name: "History", icon: History, path: "/history" },
    { name: "Education", icon: BookOpen, path: "/resources" },
    { name: "Appointments", icon: CalendarDays, path: "/appointments" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <>
      <style>{`
        .education-page {
          background: #080d19;
          color: #f8fafc;
          min-height: 100vh;
        }

        .education-sidebar {
          background: #0d1423;
          border-color: rgba(255,255,255,.10);
        }

        .education-main {
          background: #080d19;
          color: #f8fafc;
        }

        .edu-muted { color: #94a3b8; }
        .edu-subtle { color: #64748b; }
        .edu-heading { color: #f8fafc; }

        .edu-card {
          background: #101827;
          border: 1px solid rgba(255,255,255,.10);
          color: #f8fafc;
        }

        .edu-chip {
          background: rgba(255,255,255,.05);
          border: 1px solid rgba(255,255,255,.10);
          color: #cbd5e1;
        }

        .edu-divider { border-color: rgba(255,255,255,.12); }

        .edu-hero {
          background: linear-gradient(110deg, #102b3d, #11182a);
          border: 1px solid rgba(34,211,238,.20);
        }

        .edu-nav-item { color: #94a3b8; }
        .edu-nav-item:hover { background: rgba(255,255,255,.06); color: white; }
        .edu-nav-active { background: rgba(34,211,238,.12); color: #22d3ee; }

        html[data-theme="light"] .education-page {
          background: #f5f8fc;
          color: #172033;
        }

        html[data-theme="light"] .education-sidebar {
          background: #ffffff;
          border-color: #e2e8f0;
          box-shadow: 2px 0 12px rgba(15,23,42,.04);
        }

        html[data-theme="light"] .education-main {
          background: #f5f8fc;
          color: #172033;
        }

        html[data-theme="light"] .edu-muted { color: #475569; }
        html[data-theme="light"] .edu-subtle { color: #64748b; }
        html[data-theme="light"] .edu-heading { color: #172033; }

        html[data-theme="light"] .edu-card {
          background: #ffffff;
          border-color: #e2e8f0;
          color: #172033;
          box-shadow: 0 3px 12px rgba(15,23,42,.035);
        }

        html[data-theme="light"] .edu-chip {
          background: #f1f5f9;
          border-color: #e2e8f0;
          color: #334155;
        }

        html[data-theme="light"] .edu-divider { border-color: #e2e8f0; }

        html[data-theme="light"] .edu-hero {
          background: linear-gradient(110deg, #e0f7fc, #eff6ff);
          border-color: #bae6fd;
        }

        html[data-theme="light"] .edu-nav-item { color: #475569; }
        html[data-theme="light"] .edu-nav-item:hover {
          background: #f1f5f9;
          color: #0f172a;
        }

        html[data-theme="light"] .edu-nav-active {
          background: #e0f7fc;
          color: #0891b2;
        }
      `}</style>

      <div className="education-page md:flex">
        <aside className="education-sidebar w-full border-b p-5 md:fixed md:inset-y-0 md:left-0 md:w-64 md:border-b-0 md:border-r">
          <h1 className="text-2xl font-bold edu-heading">
            Skin<span className="text-cyan-500">AI</span>
          </h1>

          <p className="mb-5 mt-10 text-xs font-semibold uppercase tracking-widest edu-subtle">
            Workspace
          </p>

          <nav className="flex gap-2 overflow-x-auto md:flex-col">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`edu-nav-item flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                    item.name === "Education" ? "edu-nav-active" : ""
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 border-t edu-divider pt-5">
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-500 hover:bg-red-500/10"
            >
              <LogOut size={19} />
              Logout
            </button>
          </div>
        </aside>

        <main className="education-main min-w-0 flex-1 p-5 md:ml-64 md:p-9 lg:p-12">
          <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm edu-muted">Knowledge center</p>
              <h2 className="mt-2 text-3xl font-bold edu-heading">
                Skin Education
              </h2>
              <p className="mt-2 text-sm edu-muted">
                Learn about common skin conditions and healthy skincare habits.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm edu-muted">
              <UserCircle size={30} className="text-cyan-500" />
              {user.name || "User"}
            </div>
          </header>

          <section className="edu-hero mb-9 rounded-2xl p-7 md:p-9">
            <div className="flex items-center gap-2 text-cyan-600">
              <Sparkles size={19} />
              <span className="text-xs font-semibold tracking-widest">
                SKIN HEALTH KNOWLEDGE
              </span>
            </div>

            <h3 className="edu-heading mt-4 max-w-2xl text-2xl font-bold md:text-3xl">
              Understand your skin. Build healthier habits.
            </h3>

            <p className="edu-muted mt-3 max-w-2xl text-sm leading-7">
              Explore basic information about different skin conditions,
              common symptoms and everyday skincare practices.
            </p>

            <button
              onClick={() => navigate("/analyze")}
              className="mt-6 flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Start Skin Analysis
              <ArrowUpRight size={17} />
            </button>
          </section>

          <section className="mb-10">
            <div className="mb-5">
              <h3 className="edu-heading text-xl font-bold">
                Common Skin Conditions
              </h3>
              <p className="edu-muted mt-1 text-sm">
                Basic educational information about skin conditions.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {conditions.map((condition, index) => (
                <article
                  key={condition.name}
                  className="edu-card rounded-2xl p-6 transition hover:border-cyan-400/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-medium text-cyan-600">
                        {condition.category}
                      </span>
                      <h4 className="edu-heading mt-2 text-xl font-bold">
                        {condition.name}
                      </h4>
                    </div>
                    <span className="rounded-xl bg-cyan-500/10 px-3 py-2 text-sm text-cyan-600">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="edu-muted mt-4 text-sm leading-7">
                    {condition.description}
                  </p>

                  <div className="mt-5">
                    <h5 className="edu-heading text-sm font-semibold">
                      Common symptoms
                    </h5>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {condition.symptoms.map((symptom) => (
                        <span
                          key={symptom}
                          className="edu-chip rounded-lg px-3 py-2 text-xs"
                        >
                          {symptom}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t edu-divider pt-4">
                    <h5 className="edu-heading text-sm font-semibold">
                      General care tips
                    </h5>
                    <ul className="mt-3 space-y-2">
                      {condition.tips.map((tip) => (
                        <li
                          key={tip}
                          className="edu-muted flex gap-2 text-sm"
                        >
                          <span className="text-cyan-500">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mb-9">
            <h3 className="edu-heading text-xl font-bold">
              Everyday Skincare Tips
            </h3>
            <p className="edu-muted mt-1 text-sm">
              Simple habits that can support general skin health.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {skincareTips.map((tip) => {
                const Icon = tip.icon;

                return (
                  <div
                    key={tip.title}
                    className="edu-card rounded-2xl p-6"
                  >
                    <div className="mb-4 inline-flex rounded-xl bg-cyan-500/10 p-3">
                      <Icon className="text-cyan-600" size={22} />
                    </div>
                    <h4 className="edu-heading font-semibold">
                      {tip.title}
                    </h4>
                    <p className="edu-muted mt-2 text-sm leading-6">
                      {tip.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-6">
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-1 shrink-0 text-amber-500"
                size={22}
              />
              <div>
                <h3 className="font-semibold text-amber-600">
                  Important Medical Information
                </h3>
                <p className="edu-muted mt-2 text-sm leading-7">
                  This section is for general education only. Skin conditions
                  can look similar and cannot be reliably diagnosed from
                  appearance alone. SkinAI predictions are experimental and
                  are not medical diagnoses. Suspected SJS-TEN or painful
                  blistering and peeling skin requires emergency medical care.
                  Consult a qualified dermatologist for medical concerns.
                </p>
              </div>
            </div>
          </section>

          <p className="edu-subtle mt-8 text-center text-xs">
            SkinAI | Learn • Understand • Care
          </p>
        </main>
      </div>
    </>
  );
}
