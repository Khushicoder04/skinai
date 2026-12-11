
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
                  item.name === "Education"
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
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Knowledge center</p>
            <h2 className="mt-2 text-3xl font-bold">Skin Education</h2>
            <p className="mt-2 text-sm text-slate-500">
              Learn about common skin conditions and healthy skincare habits.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-300">
            <UserCircle size={30} className="text-cyan-400" />
            {user.name || "User"}
          </div>
        </header>

        <section className="mb-9 rounded-2xl border border-cyan-400/15 bg-gradient-to-r from-[#102b3d] to-[#11182a] p-7 md:p-9">
          <div className="flex items-center gap-2 text-cyan-300">
            <Sparkles size={19} />
            <span className="text-xs font-semibold tracking-widest">
              SKIN HEALTH KNOWLEDGE
            </span>
          </div>

          <h3 className="mt-4 max-w-2xl text-2xl font-bold md:text-3xl">
            Understand your skin. Build healthier habits.
          </h3>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            Explore basic information about different skin conditions,
            common symptoms and everyday skincare practices.
          </p>

          <button
            onClick={() => navigate("/analyze")}
            className="mt-6 flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
          >
            Start Skin Analysis
            <ArrowUpRight size={17} />
          </button>
        </section>

        <section className="mb-10">
          <div className="mb-5">
            <h3 className="text-xl font-bold">Common Skin Conditions</h3>
            <p className="mt-1 text-sm text-slate-500">
              Basic educational information about skin conditions.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {conditions.map((condition, index) => (
              <article
                key={condition.name}
                className="rounded-2xl border border-white/10 bg-[#101827] p-6 transition hover:border-cyan-400/30"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-medium text-cyan-400">
                      {condition.category}
                    </span>
                    <h4 className="mt-2 text-xl font-bold">
                      {condition.name}
                    </h4>
                  </div>
                  <span className="rounded-xl bg-cyan-400/10 px-3 py-2 text-sm text-cyan-400">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {condition.description}
                </p>

                <div className="mt-5">
                  <h5 className="text-sm font-semibold text-slate-200">
                    Common symptoms
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {condition.symptoms.map((symptom) => (
                      <span
                        key={symptom}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400"
                      >
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <h5 className="text-sm font-semibold text-slate-200">
                    General care tips
                  </h5>
                  <ul className="mt-3 space-y-2">
                    {condition.tips.map((tip) => (
                      <li
                        key={tip}
                        className="flex gap-2 text-sm text-slate-400"
                      >
                        <span className="text-cyan-400">•</span>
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
          <h3 className="text-xl font-bold">Everyday Skincare Tips</h3>
          <p className="mt-1 text-sm text-slate-500">
            Simple habits that can support general skin health.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {skincareTips.map((tip) => {
              const Icon = tip.icon;

              return (
                <div
                  key={tip.title}
                  className="rounded-2xl border border-white/10 bg-[#101827] p-6"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-cyan-400/10 p-3">
                    <Icon className="text-cyan-400" size={22} />
                  </div>
                  <h4 className="font-semibold">{tip.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {tip.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-1 shrink-0 text-amber-400" size={22} />
            <div>
              <h3 className="font-semibold text-amber-300">
                Important Medical Information
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">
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

        <p className="mt-8 text-center text-xs text-slate-600">
          SkinAI | Learn • Understand • Care
        </p>
      </main>
    </div>
  );
}
