import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('rbtechs_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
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
      aria-label="Cookie Preferences"
      className="fixed bottom-5 left-5 right-5 sm:right-auto sm:max-w-sm z-40"
    >
      <div className="bg-white text-slate-800 rounded-xl border border-slate-200 shadow-lg p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-xs font-bold text-slate-900">Cookie notice</h3>
          <button
            type="button"
            onClick={() => handleConsent('essential_only')}
            className="text-slate-400 hover:text-slate-700 p-0.5 rounded"
            aria-label="Dismiss cookie notice"
          >
            <X size={14} />
          </button>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed mb-3">
          This site uses essential cookies and Google AdSense cookies to keep our software free.{' '}
          <Link to="/privacy/general" className="text-[#0B5D7A] font-medium hover:underline">
            Privacy Policy
          </Link>
        </p>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => handleConsent('essential_only')}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => handleConsent('accepted')}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0B5D7A] hover:bg-[#07445A] rounded-lg transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
