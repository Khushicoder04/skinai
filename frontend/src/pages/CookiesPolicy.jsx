
import { Link } from "react-router-dom";

export default function CookiesPolicy() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="text-teal-400 hover:underline">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold mt-8 mb-3">Cookies Policy</h1>
        <p className="text-slate-400 mb-8">Last updated: December 2026</p>

        <div className="space-y-7 text-slate-300 leading-7">
          <section>
            <h2 className="text-xl font-semibold text-white mb-2">1. What Are Cookies?</h2>
            <p>
              Cookies are small files stored by websites in your browser.
              They can help websites remember preferences and maintain
              certain features.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">2. How SkinAI Uses Storage</h2>
            <p>
              SkinAI may use browser storage or similar technologies to
              remember login sessions and your cookie consent preference.
              The application may also use essential technologies required
              for its functionality.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">3. Types of Cookies</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Essential:</strong> Support basic application functionality and authentication.</li>
              <li><strong>Preference:</strong> Remember choices such as your consent preference.</li>
              <li><strong>Analytics:</strong> May be used to understand application usage if an analytics service is added.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">4. Managing Your Preferences</h2>
            <p>
              You can manage cookies through your browser settings. You can
              also change your consent choice using the cookie preference
              control when it is available in SkinAI.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">5. Third-Party Services</h2>
            <p>
              Hosting, authentication, or other integrated services may use
              their own technologies. Their practices are governed by their
              respective privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">6. Policy Updates</h2>
            <p>
              This policy may change when the application's storage or
              technology practices change.
            </p>
          </section>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 text-sm text-slate-400">
          <Link to="/terms" className="hover:text-teal-400 mr-5">Terms & Conditions</Link>
          <Link to="/privacy-policy" className="hover:text-teal-400">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}
