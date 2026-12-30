import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import brandLogo from '../assets/ICON.png';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Apps', path: '/products' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      {/* Crisp 3px RBTECHS geometric signature stripe (Sea Blue · Gold · Red) */}
      <div className="h-[3px] w-full rb-triad-bar" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img
              src={brandLogo}
              alt="RBTECHS"
              className="w-8 h-8 rounded-lg object-contain border border-slate-200/80 bg-white p-0.5"
            />
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              RB<span className="text-[#0B5D7A]">TECHS</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'text-[#0B5D7A] bg-[#EAF4F8]'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="ml-3 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#0B5D7A] hover:bg-[#07445A] transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1 shadow-sm">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                  active
                    ? 'text-[#0B5D7A] bg-[#EAF4F8]'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block mt-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-center text-white bg-[#0B5D7A] hover:bg-[#07445A]"
          >
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
