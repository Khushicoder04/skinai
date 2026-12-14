
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="text-teal-400 hover:underline">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold mt-8 mb-3">Privacy Policy</h1>
        <p className="text-slate-400 mb-8">Last updated: December 2026</p>

        <div className="space-y-7 text-slate-300 leading-7">
          <section>
            <h2 className="text-xl font-semibold text-white mb-2">1. Introduction</h2>
            <p>
              This Privacy Policy explains how SkinAI handles information
              when you use our skin disease prediction application.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">2. Information We May Collect</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Account information such as your name and email address.</li>
              <li>Skin images that you choose to upload for analysis.</li>
              <li>Prediction results and analysis history.</li>
              <li>Appointment and profile information that you provide.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">3. How We Use Information</h2>
            <p>Information is used to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Create and manage your account.</li>
              <li>Process skin images and generate predictions.</li>
              <li>Display your previous analysis results.</li>
              <li>Manage appointments and account settings.</li>
              <li>Maintain and improve application functionality.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">4. Skin Images</h2>
            <p>
              Skin images are provided by users for analysis. They may be
              processed by the SkinAI machine learning service. Do not upload
              images containing information you are not comfortable sharing.
              The exact storage and deletion period depends on the application's
              current implementation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">5. Data Storage and Security</h2>
            <p>
              Account and application information may be stored using the
              project's database and hosting services. We take reasonable
              measures to protect information, but no online system can
              guarantee complete security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">6. Sharing of Information</h2>
            <p>
              Information may be processed by service providers that operate
              the application, such as database, hosting, and machine learning
              services. We do not claim that information is never shared with
              these providers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">7. Your Choices</h2>
            <p>
              You should keep your account information accurate and contact
              the project administrator to request access, correction, or
              deletion of your information, subject to applicable requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">8. Policy Updates</h2>
            <p>
              This policy may be updated as SkinAI features and data practices
              change. The latest version will be published on this page.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">9. Contact</h2>
            <p>
              For privacy-related questions, contact the SkinAI project
              administrator through the application's support channel.
            </p>
          </section>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 text-sm text-slate-400">
          <Link to="/terms" className="hover:text-teal-400 mr-5">Terms & Conditions</Link>
          <Link to="/cookies-policy" className="hover:text-teal-400">Cookies Policy</Link>
        </div>
      </div>
    </div>
  );
}
