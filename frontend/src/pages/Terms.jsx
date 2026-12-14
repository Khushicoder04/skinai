
import { Link } from "react-router-dom";

export default function Terms() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="text-teal-400 hover:underline">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold mt-8 mb-3">
          Terms & Conditions
        </h1>
        <p className="text-slate-400 mb-8">Last updated: December 2026</p>

        <div className="space-y-7 text-slate-300 leading-7">
          <section>
            <h2 className="text-xl font-semibold text-white mb-2">1. Introduction</h2>
            <p>
              Welcome to SkinAI. By accessing or using this application, you
              agree to follow these Terms and Conditions. Please read them
              carefully before using our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">2. About SkinAI</h2>
            <p>
              SkinAI is an educational and experimental machine learning
              application that analyzes uploaded skin images and provides
              possible skin condition predictions and general information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">3. Medical Disclaimer</h2>
            <p>
              SkinAI is not a medical device and does not provide a medical
              diagnosis or professional medical advice. Predictions may be
              inaccurate. Always consult a qualified dermatologist for
              diagnosis and treatment.
            </p>
            <p className="mt-2">
              Do not delay medical care or rely on SkinAI during a medical
              emergency.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">4. User Responsibilities</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate registration information.</li>
              <li>Keep your login credentials secure.</li>
              <li>Upload only images you have permission to use.</li>
              <li>Do not misuse, damage, or attempt to disrupt the application.</li>
              <li>Do not use SkinAI as a replacement for professional healthcare.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">5. Accounts and Security</h2>
            <p>
              You are responsible for activity performed through your account.
              Contact the application administrator if you suspect unauthorized
              access.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">6. Accuracy and Availability</h2>
            <p>
              We do not guarantee that predictions, information, or application
              services will always be accurate, uninterrupted, or error-free.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">7. Changes to These Terms</h2>
            <p>
              These terms may be updated when the application or its features
              change. Continued use after an update means you acknowledge the
              revised terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">8. Contact</h2>
            <p>
              For questions about these terms, contact the SkinAI project
              administrator through the application's support channel.
            </p>
          </section>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 text-sm text-slate-400">
          <Link to="/privacy-policy" className="hover:text-teal-400 mr-5">Privacy Policy</Link>
          <Link to="/cookies-policy" className="hover:text-teal-400">Cookies Policy</Link>
        </div>
      </div>
    </div>
  );
}
