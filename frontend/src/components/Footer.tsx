import { Wind, Phone, MessageCircle, MapPin, Heart } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';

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

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'magic-ac-service'
  );

  return (
    <footer className="bg-deep-blue-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-electric-cyan flex items-center justify-center">
                <Wind className="w-5 h-5 text-deep-blue-900" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-heading font-black text-lg text-white leading-none">Magic AC</div>
                <div className="text-electric-cyan text-xs font-medium">Split AC Service & Repair</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5 max-w-sm">
              Your trusted Split AC service partner in Ahmedabad & Gandhinagar. Expert technicians,
              same-day service, and affordable pricing for all Split AC brands.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:8000262644"
                className="flex items-center gap-2.5 text-white/80 hover:text-electric-cyan transition-colors text-sm"
              >
                <Phone className="w-4 h-4 text-electric-cyan" />
                80002 62644
              </a>
              <a
                href="https://wa.me/918000262644"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/80 hover:text-green-400 transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4 text-green-400" />
                WhatsApp: 80002 62644
              </a>
              <a
                href="https://www.instagram.com/magical_sofa_cleaning?igsh=MW42bHIweG9oZDV0bQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/80 hover:text-pink-400 transition-colors text-sm"
              >
                <SiInstagram className="w-4 h-4 text-pink-400" />
                Follow us on Instagram
              </a>
              <a
                href="https://share.google/TpLSMFkoqoVMvRAQm"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/80 hover:text-white transition-colors text-sm"
              >
                <GoogleIcon className="w-4 h-4" />
                Google Business Profile
              </a>
              <div className="flex items-center gap-2.5 text-white/60 text-sm">
                <MapPin className="w-4 h-4 text-electric-cyan" />
                Ahmedabad & Gandhinagar, Gujarat
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-700 text-white mb-5 text-sm uppercase tracking-wider">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {[
                'Split AC Installation',
                'Split AC Repair',
                'Split AC Gas Refilling',
                'Split AC Water Jet Service',
                'Split AC Foam Water Jet Service',
                'AMC Contract',
              ].map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('services')}
                    className="text-white/60 hover:text-electric-cyan transition-colors text-sm text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-700 text-white mb-5 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Services', id: 'services' },
                { label: 'Pricing', id: 'pricing' },
                { label: 'AC Jet Gallery', id: 'ac-jet-gallery' },
                { label: 'Service Areas', id: 'service-areas' },
                { label: 'Book Now', id: 'contact' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-white/60 hover:text-electric-cyan transition-colors text-sm text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-6">
              <button
                onClick={() => scrollTo('contact')}
                className="btn-cyan px-5 py-2.5 rounded-xl text-sm font-bold"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Magic AC Service & Repair. All rights reserved.
            Serving Ahmedabad & Gandhinagar.
          </p>
          <p className="text-white/40 text-xs flex items-center gap-1">
            Built with{' '}
            <Heart className="w-3 h-3 text-electric-cyan fill-current" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-electric-cyan hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
