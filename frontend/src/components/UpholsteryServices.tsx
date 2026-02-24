import { Sparkles, Phone } from 'lucide-react';

const services = [
  {
    image: '/assets/generated/sofa-icon.dim_200x200.png',
    title: 'Sofa Deep Cleaning',
    description:
      'Professional deep cleaning for all sofa types — fabric, leather, and velvet. Removes dust, stains, allergens, and odours for a fresh, hygienic sofa.',
    price: '₹90',
    priceNote: 'per running foot',
    badge: '🔥 Best Price',
    highlight: true,
  },
  {
    image: '/assets/generated/carpet-icon.dim_200x200.png',
    title: 'Carpet Deep Cleaning',
    description:
      'High-pressure foam extraction cleaning for carpets and rugs. Eliminates embedded dirt, pet hair, and bacteria for a spotless, sanitized carpet.',
    price: 'Call for Price',
    priceNote: 'based on carpet size',
    badge: null,
    highlight: false,
  },
  {
    image: null,
    title: 'Chair Deep Cleaning',
    description:
      'Deep cleaning for office chairs, dining chairs, and recliners. Removes grime, sweat stains, and allergens — restoring freshness and hygiene.',
    price: 'Call for Price',
    priceNote: 'per chair',
    badge: null,
    highlight: false,
  },
  {
    image: '/assets/generated/mattress-icon.dim_200x200.png',
    title: 'Mattress Deep Cleaning',
    description:
      'UV sanitization and deep foam cleaning for mattresses. Kills dust mites, bacteria, and allergens for a healthier, cleaner sleep environment.',
    price: 'Call for Price',
    priceNote: 'based on mattress size',
    badge: null,
    highlight: false,
  },
];

// Chair icon as SVG fallback
function ChairIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="12" y="8" width="40" height="22" rx="6" fill="currentColor" opacity="0.8" />
      <rect x="8" y="30" width="48" height="8" rx="4" fill="currentColor" />
      <rect x="14" y="38" width="6" height="18" rx="3" fill="currentColor" opacity="0.7" />
      <rect x="44" y="38" width="6" height="18" rx="3" fill="currentColor" opacity="0.7" />
      <rect x="20" y="50" width="24" height="4" rx="2" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

export default function UpholsteryServices() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="upholstery"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ background: 'oklch(0.14 0.04 240)' }}
    >
      {/* Background grid decoration */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(oklch(0.78 0.16 195) 1px, transparent 1px), linear-gradient(90deg, oklch(0.78 0.16 195) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Decorative glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'oklch(0.78 0.16 195)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-cyan/10 border border-electric-cyan/30 mb-4">
            <Sparkles className="w-4 h-4 text-electric-cyan" />
            <span className="text-electric-cyan text-sm font-semibold uppercase tracking-wide">
              Deep Cleaning Services
            </span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Sofa &amp; Upholstery Deep Cleaning
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Professional deep cleaning for your sofa, carpet, chair &amp; mattress — hygienic,
            fresh, and affordable. Sofa cleaning starts at just{' '}
            <span className="text-electric-cyan font-bold">₹90 per running foot</span>.
          </p>
        </div>

        {/* Hero image */}
        <div className="mb-12 rounded-3xl overflow-hidden border border-white/10 shadow-2xl max-w-4xl mx-auto">
          <img
            src="/assets/generated/sofa-cleaning-hero.dim_800x500.jpg"
            alt="Professional sofa and upholstery deep cleaning service Ahmedabad"
            className="w-full h-56 sm:h-72 lg:h-80 object-cover"
          />
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {services.map((item) => (
            <div
              key={item.title}
              className={`relative card-hover rounded-2xl p-6 border flex flex-col ${
                item.highlight
                  ? 'bg-white/10 backdrop-blur-sm border-electric-cyan/50 ring-2 ring-electric-cyan/40'
                  : 'bg-white/5 backdrop-blur-sm border-white/10'
              } group`}
            >
              {item.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-electric-cyan text-deep-blue-900 text-xs font-bold shadow-cyan whitespace-nowrap">
                    {item.badge}
                  </span>
                </div>
              )}

              {/* Icon / Image */}
              <div className="flex justify-center mb-5">
                <div
                  className={`w-20 h-20 rounded-2xl flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-200 ${
                    item.highlight ? 'bg-electric-cyan/20' : 'bg-white/10'
                  }`}
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-14 h-14 object-contain"
                    />
                  ) : (
                    <ChairIcon
                      className={`w-12 h-12 ${item.highlight ? 'text-electric-cyan' : 'text-white/70'}`}
                    />
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-heading font-bold text-white text-lg text-center mb-2">
                  {item.title}
                </h3>
                <p className="text-white/55 text-sm text-center leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              {/* Price */}
              <div className="mt-auto">
                <div className="text-center mb-4">
                  <span
                    className={`font-heading font-black text-2xl ${
                      item.highlight ? 'text-electric-cyan' : 'text-white'
                    }`}
                  >
                    {item.price}
                  </span>
                  <p className="text-white/40 text-xs mt-0.5">{item.priceNote}</p>
                </div>
                <button
                  onClick={() => scrollTo('contact')}
                  className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                    item.highlight
                      ? 'btn-cyan'
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  }`}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-white/40 text-sm mb-6">
            * Sofa cleaning price is ₹90 per running foot for deep cleaning. Final price may vary
            based on fabric type and condition.
            <br className="hidden sm:block" />
            Call us for a free estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollTo('contact')}
              className="btn-cyan px-10 py-4 rounded-2xl text-base font-bold shadow-cyan inline-flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Book Cleaning Service
            </button>
            <a
              href="tel:8000262644"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-2xl text-base font-bold border border-electric-cyan/40 text-electric-cyan hover:bg-electric-cyan/10 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call 80002 62644
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
