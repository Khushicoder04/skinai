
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
import Footer from "../../components/Footer";

function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 py-4 sm:px-10 xl:px-16 2xl:px-20">

          <Link to="/" className="flex shrink-0 items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-950">
              <Sparkles size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight">SkinAI</span>
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            <a href="#features" className="text-sm text-slate-300 transition hover:text-white">Features</a>
            <a href="#how-it-works" className="text-sm text-slate-300 transition hover:text-white">How It Works</a>
            <a href="#conditions" className="text-sm text-slate-300 transition hover:text-white">Conditions</a>
          </div>

          <div className="flex shrink-0 items-center gap-5">
            <Link to="/login" className="hidden text-sm font-medium text-slate-300 transition hover:text-white sm:block">
              Log in
            </Link>
            <Link to="/register" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200">
              Get Started
            </Link>
          </div>

        </div>
      </nav>

      <main>

        {/* Hero */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-20">

          {/* Background effects */}
          <div className="pointer-events-none absolute left-[10%] top-[20%] -z-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[140px]" />
          <div className="pointer-events-none absolute bottom-[5%] right-[5%] -z-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[150px]" />

          <div className="relative z-10 mx-auto grid w-full max-w-[1600px] -translate-y-3 grid-cols-1 items-center gap-14 px-6 py-12 sm:px-10 lg:min-h-[calc(100svh-80px)] lg:-translate-y-7 lg:grid-cols-2 lg:gap-16 xl:gap-24 xl:px-16 2xl:px-20">

            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="w-full max-w-[760px]"
            >
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-300">
                <Sparkles size={16} />
                AI-powered preliminary skin screening
              </div>

              <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
                Understand your skin with
                <span className="mt-2 block text-slate-400">
                  intelligent analysis.
                </span>
              </h1>

              <p className="mt-7 max-w-[650px] text-base leading-8 text-slate-400 sm:text-lg">
                Upload a skin image and receive an AI-based preliminary
                screening result with educational information about
                supported skin conditions.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/register"
                  className="group flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  Analyze Your Skin
                  <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href="#how-it-works"
                  className="flex items-center justify-center rounded-full border border-white/15 px-8 py-4 font-semibold text-white transition hover:bg-white/5"
                >
                  How it works
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={17} />
                  Secure
                </div>
                <div className="flex items-center gap-2">
                  <Brain size={17} />
                  AI-assisted
                </div>
                <div className="flex items-center gap-2">
                  <Stethoscope size={17} />
                  Dermatologist support
                </div>
              </div>
            </motion.div>

            {/* Right AI Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="flex w-full items-center justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[650px]">

                <div className="absolute -inset-10 rounded-[3rem] bg-cyan-500/10 blur-3xl" />

                <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl sm:p-7">
                  <div className="rounded-3xl border border-white/10 bg-slate-900 p-5 sm:p-7">

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-500">AI Skin Analysis</p>
                        <h3 className="mt-2 text-xl font-semibold sm:text-2xl">Upload an image</h3>
                      </div>

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                        <ScanSearch size={21} />
                      </div>
                    </div>

                    <div className="mt-7 flex min-h-[270px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-5 sm:min-h-[320px]">

                      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                        <Upload size={27} className="text-slate-300" />
                      </div>

                      <p className="text-center text-base font-medium sm:text-lg">
                        Drop your skin image here
                      </p>

                      <p className="mt-2 text-sm text-slate-500">
                        JPG, JPEG or PNG
                      </p>

                      <Link
                        to="/register"
                        className="mt-6 rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                      >
                        Choose Image
                      </Link>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-4">
                      <div className="rounded-xl border border-white/5 bg-white/[0.04] p-4">
                        <p className="text-xs text-slate-500">Analysis</p>
                        <p className="mt-2 text-sm font-medium">AI-assisted</p>
                      </div>

                      <div className="rounded-xl border border-white/5 bg-white/[0.04] p-4">
                        <p className="text-xs text-slate-500">Result</p>
                        <p className="mt-2 text-sm font-medium">Educational</p>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-white/10 py-24 lg:py-32">
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 xl:px-16 2xl:px-20">

            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                Built for clarity
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Everything you need in one place.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-400 sm:text-lg">
                SkinAI combines AI-assisted screening with educational
                information, history tracking, and access to dermatology
                support.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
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
          className="border-t border-white/10 bg-white/[0.02] py-24 lg:py-32"
        >
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 xl:px-16 2xl:px-20">

            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                Simple process
              </p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
                How SkinAI works
              </h2>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Step number="01" title="Upload" text="Upload a clear image of the affected skin area." />
              <Step number="02" title="Analyze" text="Our trained AI model processes the image." />
              <Step number="03" title="Understand" text="Review the model result and educational information." />
              <Step number="04" title="Consult" text="Seek professional evaluation when appropriate." />
            </div>

          </div>
        </section>

        {/* Conditions */}
        <section id="conditions" className="border-t border-white/10 py-24 lg:py-32">
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 xl:px-16 2xl:px-20">

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                  Supported conditions
                </p>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
                  Learn about common skin conditions.
                </h2>
              </div>

              <p className="max-w-md text-sm leading-7 text-slate-500">
                Supported conditions will depend on the dataset used to
                train and evaluate the deployed model.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {["Acne", "Eczema", "Psoriasis", "Vitiligo"].map((condition) => (
                <div
                  key={condition}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:-translate-y-1 hover:bg-white/[0.07]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                    <Sparkles size={19} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{condition}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    Educational information and general awareness resources.
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Disclaimer */}
        <section className="border-t border-white/10 py-20 lg:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <ShieldCheck className="mx-auto text-slate-400" size={30} />
            <h3 className="mt-5 text-xl font-semibold">
              Important medical disclaimer
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              SkinAI is intended for educational and preliminary screening
              purposes only. AI predictions are not medical diagnoses and
              should not replace evaluation by a qualified dermatologist
              or other healthcare professional.
            </p>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-9"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
        {icon}
      </div>
      <h3 className="mt-6 text-lg font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-500">{description}</p>
    </motion.div>
  );
}

function Step({ number, title, text }) {
  return (
    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-8">
      <span className="text-sm font-semibold text-slate-500">{number}</span>
      <h3 className="mt-5 text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-500">{text}</p>
    </div>
  );
}

export default Home;
