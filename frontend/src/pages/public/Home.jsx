import { Link } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  ShieldCheck,
  ScanSearch,
  History,
  Stethoscope,
  Sparkles,
  Upload,
} from "lucide-react";
import { motion } from "motion/react";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-950">
              <Sparkles size={19} />
            </div>

            <span className="text-xl font-bold tracking-tight">
              SkinAI
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-slate-300 hover:text-white">
              Features
            </a>

            <a href="#how-it-works" className="text-sm text-slate-300 hover:text-white">
              How It Works
            </a>

            <a href="#conditions" className="text-sm text-slate-300 hover:text-white">
              Conditions
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden text-sm font-medium text-slate-300 hover:text-white sm:block"
            >
              Log in
            </Link>

            <Link
              to="/register"
              className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="overflow-hidden">

        <section className="relative flex min-h-screen items-center pt-24">

          {/* Background glow */}
          <div className="absolute left-1/2 top-1/3 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">

            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                <Sparkles size={15} />
                AI-powered preliminary skin screening
              </div>

              <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                Understand your skin with
                <span className="block text-slate-400">
                  intelligent analysis.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
                Upload a skin image and receive an AI-based preliminary
                screening result with educational information about
                supported skin conditions.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">

                <Link
                  to="/register"
                  className="group flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  Analyze Your Skin
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <a
                  href="#how-it-works"
                  className="flex items-center justify-center rounded-full border border-white/15 px-6 py-3.5 font-semibold text-white transition hover:bg-white/5"
                >
                  How it works
                </a>

              </div>

              <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} />
                  Secure
                </div>

                <div className="flex items-center gap-2">
                  <Brain size={16} />
                  AI-assisted
                </div>

                <div className="flex items-center gap-2">
                  <Stethoscope size={16} />
                  Dermatologist support
                </div>
              </div>
            </motion.div>

            {/* Right AI Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative"
            >
              <div className="relative mx-auto max-w-md">

                <div className="absolute -inset-8 rounded-[3rem] bg-cyan-500/10 blur-3xl" />

                <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl">

                  <div className="rounded-3xl border border-white/10 bg-slate-900 p-5">

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-500">
                          AI Skin Analysis
                        </p>

                        <h3 className="mt-1 text-lg font-semibold">
                          Upload an image
                        </h3>
                      </div>

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                        <ScanSearch size={19} />
                      </div>
                    </div>

                    <div className="mt-6 flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03]">

                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                        <Upload size={26} className="text-slate-300" />
                      </div>

                      <p className="font-medium">
                        Drop your skin image here
                      </p>

                      <p className="mt-2 text-sm text-slate-500">
                        JPG, JPEG or PNG
                      </p>

                      <Link
                        to="/register"
                        className="mt-5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950"
                      >
                        Choose Image
                      </Link>

                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">

                      <div className="rounded-xl bg-white/[0.04] p-3">
                        <p className="text-xs text-slate-500">
                          Analysis
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          AI-assisted
                        </p>
                      </div>

                      <div className="rounded-xl bg-white/[0.04] p-3">
                        <p className="text-xs text-slate-500">
                          Result
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          Educational
                        </p>
                      </div>

                    </div>

                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-white/10 py-24">

          <div className="mx-auto max-w-7xl px-6">

            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                Built for clarity
              </p>

              <h2 className="mt-3 text-4xl font-bold tracking-tight">
                Everything you need in one place.
              </h2>

              <p className="mt-4 text-slate-400">
                SkinAI combines AI-assisted screening with educational
                information, history tracking, and access to dermatology
                support.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">

              <FeatureCard
                icon={<Brain size={21} />}
                title="AI Skin Analysis"
                description="Analyze supported skin images using a trained deep learning model."
              />

              <FeatureCard
                icon={<History size={21} />}
                title="Prediction History"
                description="Keep track of previous analyses and review your results over time."
              />

              <FeatureCard
                icon={<Stethoscope size={21} />}
                title="Dermatologist Support"
                description="Request professional consultation when you need further evaluation."
              />

            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="border-t border-white/10 bg-white/[0.02] py-24"
        >

          <div className="mx-auto max-w-7xl px-6">

            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                Simple process
              </p>

              <h2 className="mt-3 text-4xl font-bold">
                How SkinAI works
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-4">

              <Step number="01" title="Upload" text="Upload a clear image of the affected skin area." />

              <Step number="02" title="Analyze" text="Our trained AI model processes the image." />

              <Step number="03" title="Understand" text="Review the model result and educational information." />

              <Step number="04" title="Consult" text="Seek professional evaluation when appropriate." />

            </div>
          </div>
        </section>

        {/* Conditions */}
        <section id="conditions" className="border-t border-white/10 py-24">

          <div className="mx-auto max-w-7xl px-6">

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                  Supported conditions
                </p>

                <h2 className="mt-3 text-4xl font-bold">
                  Learn about common skin conditions.
                </h2>
              </div>

              <p className="max-w-md text-sm leading-6 text-slate-500">
                Supported conditions will depend on the dataset used to
                train and evaluate the deployed model.
              </p>

            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {["Acne", "Eczema", "Psoriasis", "Vitiligo"].map(
                (condition) => (
                  <div
                    key={condition}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:bg-white/[0.07]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                      <Sparkles size={18} />
                    </div>

                    <h3 className="mt-5 text-lg font-semibold">
                      {condition}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Educational information and general awareness
                      resources.
                    </p>
                  </div>
                )
              )}

            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="border-t border-white/10 py-16">

          <div className="mx-auto max-w-4xl px-6 text-center">

            <ShieldCheck className="mx-auto text-slate-400" size={28} />

            <h3 className="mt-4 text-xl font-semibold">
              Important medical disclaimer
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              SkinAI is intended for educational and preliminary screening
              purposes only. AI predictions are not medical diagnoses and
              should not replace evaluation by a qualified dermatologist
              or other healthcare professional.
            </p>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 text-sm text-slate-500 md:flex-row">

          <p>
            © 2026 SkinAI. Educational screening platform.
          </p>

          <div className="flex gap-6">
            <Link to="/login" className="hover:text-white">
              Login
            </Link>

            <Link to="/register" className="hover:text-white">
              Get Started
            </Link>
          </div>

        </div>

      </footer>

    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="rounded-2xl border border-white/10 bg-white/[0.04] p-7"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
        {icon}
      </div>

      <h3 className="mt-6 text-lg font-semibold">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {description}
      </p>
    </motion.div>
  );
}

function Step({ number, title, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
      <span className="text-sm font-semibold text-slate-500">
        {number}
      </span>

      <h3 className="mt-5 text-xl font-semibold">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {text}
      </p>
    </div>
  );
}

export default Home;