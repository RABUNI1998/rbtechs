import { useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import WhatsAppWidget from './WhatsAppWidget';
import CookieConsent from './CookieConsent';
import brandLogo from '../assets/ICON.png';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-[#073B4E] text-white">
        <div className="h-[3px] w-full rb-triad-bar" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            {/* Brand */}
            <div className="md:col-span-2 space-y-3">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <img
                  src={brandLogo}
                  alt="RBTECHS"
                  className="w-8 h-8 rounded-lg object-contain bg-white p-0.5"
                />
                <span className="text-lg font-extrabold tracking-tight text-white">RBTECHS</span>
              </Link>
              <p className="text-sm text-sky-100/75 max-w-sm leading-relaxed">
                Software development studio building practical websites, offline-first Windows &amp; Android apps, and custom business systems for individuals and organizations worldwide.
              </p>
              <p className="text-xs text-sky-100/60">
                <a href="mailto:support@rbtechs.online" className="hover:text-white transition-colors">
                  support@rbtechs.online
                </a>
                {' · '}
                <a
                  href="https://github.com/RB-TECHS/rb-apps-releases/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub Releases
                </a>
              </p>
            </div>

            {/* Software */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-200/70 mb-3">
                Software
              </h3>
              <ul className="space-y-2 text-sm text-sky-100/80">
                <li>
                  <Link to="/products/rb-disk-cleaner" className="hover:text-white transition-colors">
                    RB DiskCleaner
                  </Link>
                </li>
                <li>
                  <Link to="/products/rb-share" className="hover:text-white transition-colors">
                    RBShare
                  </Link>
                </li>
                <li>
                  <Link to="/products/rb-audio-extractor" className="hover:text-white transition-colors">
                    RB Audio Extractor
                  </Link>
                </li>
                <li>
                  <Link to="/products/rb-player" className="hover:text-white transition-colors">
                    RB Player
                  </Link>
                </li>
              </ul>
            </div>

            {/* Studio */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-200/70 mb-3">
                Studio
              </h3>
              <ul className="space-y-2 text-sm text-sky-100/80">
                <li>
                  <Link to="/services" className="hover:text-white transition-colors">
                    Custom Services
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/review" className="hover:text-white transition-colors">
                    Leave a Review
                  </Link>
                </li>
                <li>
                  <Link to="/privacy/general" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <a href="/.well-known/security.txt" className="hover:text-white transition-colors">
                    Security Disclosure
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sky-100/55">
            <span>&copy; {new Date().getFullYear()} RBTECHS (Rabuni Tech Solutions). All rights reserved.</span>
            <span>Built by Joseph Marfo &amp; RBTECHS Team</span>
          </div>
        </div>
      </footer>

      <WhatsAppWidget />
      <CookieConsent />
    </div>
  );
}
