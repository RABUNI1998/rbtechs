import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X, ShieldCheck } from 'lucide-react';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('rbtechs_cookie_consent');
    if (!consent) {
      // Small delay so it smoothly appears after initial page render
      const timer = setTimeout(() => setIsVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleConsent = (choice: 'accepted' | 'essential_only') => {
    localStorage.setItem('rbtechs_cookie_consent', choice);
    localStorage.setItem('rbtechs_cookie_consent_date', new Date().toISOString());
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Cookie Consent"
      className="fixed bottom-4 right-4 left-4 md:left-auto md:max-w-md z-50 animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div className="bg-slate-900 text-slate-100 rounded-xl border border-slate-800 shadow-2xl p-5 md:p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
              <Cookie size={18} />
            </div>
            <h3 className="text-sm font-bold text-white tracking-tight">
              Cookie & Privacy Preferences
            </h3>
          </div>
          <button
            onClick={() => handleConsent('essential_only')}
            className="text-slate-400 hover:text-white transition-colors p-1 rounded-md hover:bg-slate-800"
            aria-label="Dismiss cookie notice"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed mb-4">
          We use essential cookies to maintain site security and optional cookies to analyze traffic and serve verified product ads in accordance with GDPR and CCPA standards.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-800">
          <Link
            to="/about"
            className="text-[11px] font-medium text-slate-400 hover:text-blue-400 transition-colors inline-flex items-center gap-1 self-center sm:self-auto py-1"
          >
            <ShieldCheck size={13} />
            Privacy Policy
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleConsent('essential_only')}
              className="flex-1 sm:flex-none px-3.5 py-1.5 text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 hover:text-white rounded-lg border border-slate-700 transition-colors"
            >
              Essential Only
            </button>
            <button
              onClick={() => handleConsent('accepted')}
              className="flex-1 sm:flex-none px-4 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-sm hover:shadow transition-all"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
