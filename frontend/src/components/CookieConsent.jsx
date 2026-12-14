
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "skinai-cookie-consent";

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const savedConsent = localStorage.getItem(STORAGE_KEY);

    if (!savedConsent) {
      setShowBanner(true);
    }
  }, []);

  const saveConsent = (analyticsEnabled) => {
    const consent = {
      essential: true,
      analytics: analyticsEnabled,
      savedAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    setShowBanner(false);
    setShowSettings(false);
  };

  const acceptAll = () => {
    // No optional analytics service is currently activated.
    saveConsent(false);
  };

  const rejectOptional = () => {
    saveConsent(false);
  };

  const customize = () => {
    setShowSettings(true);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[100]">
      <div className="max-w-5xl mx-auto rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-2xl text-white">
        <h2 className="text-lg font-bold mb-2">
          Your Privacy Matters
        </h2>

        <p className="text-sm text-slate-300 leading-6">
          SkinAI uses essential browser storage to support application
          functionality and remember your preferences. Read our{" "}
          <Link
            to="/cookies-policy"
            className="text-teal-400 underline"
          >
            Cookies Policy
          </Link>{" "}
          to learn more.
        </p>

        {showSettings && (
          <div className="mt-4 rounded-lg bg-slate-800 p-4">
            <div className="flex justify-between items-center gap-3">
              <div>
                <p className="font-semibold">Essential storage</p>
                <p className="text-xs text-slate-400">
                  Required for basic application functionality.
                </p>
              </div>
              <span className="text-xs text-teal-400">Always active</span>
            </div>

            <div className="flex justify-between items-center gap-3 mt-4">
              <div>
                <p className="font-semibold">Analytics</p>
                <p className="text-xs text-slate-400">
                  Optional analytics are not currently activated.
                </p>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="h-5 w-5 accent-teal-500"
                aria-label="Analytics preference"
              />
            </div>

            <button
              onClick={() => saveConsent(false)}
              className="mt-4 rounded-lg bg-teal-600 px-5 py-2 text-sm font-semibold hover:bg-teal-500"
            >
              Save Preferences
            </button>
          </div>
        )}

        <div className="flex flex-wrap gap-3 mt-5">
          <button
            onClick={acceptAll}
            className="rounded-lg bg-teal-600 px-5 py-2 text-sm font-semibold hover:bg-teal-500"
          >
            Accept
          </button>

          <button
            onClick={rejectOptional}
            className="rounded-lg border border-slate-600 px-5 py-2 text-sm hover:bg-slate-800"
          >
            Reject
          </button>

          <button
            onClick={customize}
            className="rounded-lg border border-slate-600 px-5 py-2 text-sm hover:bg-slate-800"
          >
            Customize
          </button>
        </div>
      </div>
    </div>
  );
}
