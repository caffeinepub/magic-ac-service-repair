import { useState, useEffect } from 'react';
import { Phone, Menu, X, Wind } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../i18n/translations';
import type { Language } from '../contexts/LanguageContext';

// Google "G" SVG icon inline
function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

const langOptions: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हि' },
  { code: 'gu', label: 'ગુ' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = translations[language].navbar;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { label: t.home, id: 'home' },
    { label: t.services, id: 'services' },
    { label: t.serviceAreas, id: 'service-areas' },
    { label: t.contact, id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-deep-blue-800 shadow-lg backdrop-blur-sm'
          : 'bg-deep-blue-900/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo('home')}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-xl bg-electric-cyan flex items-center justify-center shadow-cyan group-hover:shadow-cyan-lg transition-all duration-200">
              <Wind className="w-5 h-5 text-deep-blue-900" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-heading font-800 text-white text-sm sm:text-base leading-none">
                Magic AC
              </span>
              <span className="text-electric-cyan text-xs font-medium leading-none mt-0.5">
                Service & Repair
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="px-4 py-2 text-sm font-medium text-white/80 hover:text-electric-cyan rounded-lg hover:bg-white/5 transition-all duration-200"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Switcher */}
            <div className="flex items-center gap-0.5 bg-white/10 rounded-lg p-0.5">
              {langOptions.map((opt) => (
                <button
                  key={opt.code}
                  onClick={() => setLanguage(opt.code)}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all duration-200 ${
                    language === opt.code
                      ? 'bg-electric-cyan text-deep-blue-900'
                      : 'text-white/70 hover:text-white'
                  }`}
                  aria-label={`Switch to ${opt.label}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <a
              href="https://www.instagram.com/magical_sofa_cleaning?igsh=MW42bHIweG9oZDV0bQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white/70 hover:text-pink-400 transition-colors duration-200 text-sm"
              aria-label="Instagram"
            >
              <SiInstagram className="w-4 h-4" />
            </a>
            <a
              href="https://share.google/TpLSMFkoqoVMvRAQm"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors duration-200 text-sm"
              aria-label="Google Business Profile"
              title="Google Business Profile"
            >
              <GoogleIcon className="w-4 h-4" />
            </a>
            <a
              href="tel:8000262644"
              className="animate-shake flex items-center gap-2 text-white/90 hover:text-electric-cyan transition-colors duration-200 text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>80002 62644</span>
            </a>
            <button
              onClick={() => scrollTo('contact')}
              className="btn-cyan px-5 py-2.5 rounded-xl text-sm font-bold shadow-cyan hover:shadow-cyan-lg"
            >
              {t.bookNow}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Mobile Language Switcher */}
            <div className="flex items-center gap-0.5 bg-white/10 rounded-lg p-0.5">
              {langOptions.map((opt) => (
                <button
                  key={opt.code}
                  onClick={() => setLanguage(opt.code)}
                  className={`px-2 py-0.5 rounded-md text-xs font-bold transition-all duration-200 ${
                    language === opt.code
                      ? 'bg-electric-cyan text-deep-blue-900'
                      : 'text-white/70 hover:text-white'
                  }`}
                  aria-label={`Switch to ${opt.label}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <a
              href="https://www.instagram.com/magical_sofa_cleaning?igsh=MW42bHIweG9oZDV0bQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-pink-400 transition-colors"
              aria-label="Instagram"
            >
              <SiInstagram className="w-4 h-4" />
            </a>
            <a
              href="https://share.google/TpLSMFkoqoVMvRAQm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors"
              aria-label="Google Business Profile"
              title="Google Business Profile"
            >
              <GoogleIcon className="w-4 h-4" />
            </a>
            <a
              href="tel:8000262644"
              className="animate-shake flex items-center gap-1.5 text-electric-cyan text-sm font-semibold"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">80002 62644</span>
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white hover:text-electric-cyan transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-white/10 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="w-full text-left px-4 py-3 text-sm font-medium text-white/80 hover:text-electric-cyan hover:bg-white/5 rounded-lg transition-all duration-200"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 px-4 flex flex-col gap-3">
              <a
                href="tel:8000262644"
                className="animate-shake btn-cyan py-3 rounded-xl font-bold text-center flex items-center justify-center gap-2 text-sm"
              >
                <Phone className="w-4 h-4" />
                {t.callUs}
              </a>
              <a
                href="https://wa.me/918000262644"
                target="_blank"
                rel="noopener noreferrer"
                className="animate-glow-pulse py-3 rounded-xl font-bold text-center flex items-center justify-center gap-2 text-sm bg-green-500 hover:bg-green-400 text-white transition-colors"
              >
                {t.whatsappUs}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
