import Navbar from './Navbar';
import { Outlet, Link } from 'react-router-dom';
import WhatsAppWidget from './WhatsAppWidget';
import CookieConsent from './CookieConsent';
import brandLogo from '../assets/ICON.png';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer className="py-12 text-center text-sm" style={{ backgroundColor: 'var(--color-brand-primary)', color: 'var(--text-inverse)' }}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center space-y-4">
          <div className="flex items-center space-x-2">
            <img src={brandLogo} alt="RBTECH Logo" className="w-8 h-8 object-contain" />
            <span className="font-extrabold text-lg text-white">RBTECH</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-xs text-white/70">
            <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link to="/products" className="hover:text-white transition-colors">Products</Link>
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link>
            <a href="/.well-known/security.txt" className="hover:text-white transition-colors">Security Disclosure</a>
          </div>
          <p className="text-xs text-white/50">&copy; {new Date().getFullYear()} RBTECH (RB-TECHS TEAM). All rights reserved.</p>
        </div>
      </footer>
      <WhatsAppWidget />
      <CookieConsent />
    </div>
  );
}
