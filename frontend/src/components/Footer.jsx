
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 px-6 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold text-white">
            Skin<span className="text-teal-400">AI</span>
          </h2>
          <p className="text-sm mt-1">
            Smart skin analysis with responsible AI.
          </p>
          <p className="text-xs mt-2">
            © {new Date().getFullYear()} SkinAI. All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
          <Link to="/terms" className="hover:text-teal-400">Terms & Conditions</Link>
          <Link to="/privacy-policy" className="hover:text-teal-400">Privacy Policy</Link>
          <Link to="/cookies-policy" className="hover:text-teal-400">Cookies Policy</Link>
        </nav>
      </div>

      <p className="max-w-7xl mx-auto text-xs text-center mt-7 leading-5">
        SkinAI provides experimental AI-based information and is not a
        substitute for professional medical advice or diagnosis. Please
        consult a qualified dermatologist.
      </p>
    </footer>
  );
}
