import { Wind, Wrench, Droplets, Zap, Waves, Shield } from 'lucide-react';

const services = [
  {
    icon: Wind,
    title: 'Split AC Installation',
    description: 'Professional installation of Split AC units. All brands, all capacities — done right the first time.',
    color: 'text-electric-cyan',
    bg: 'bg-electric-cyan/10',
    border: 'border-electric-cyan/20',
  },
  {
    icon: Wrench,
    title: 'Split AC Repair',
    description: 'Fast diagnosis and repair of all Split AC problems — cooling issues, noise, leaks, and more.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20',
  },
  {
    icon: Droplets,
    title: 'Split AC Gas Refilling',
    description: 'Refrigerant gas refilling (R22, R32, R410A) to restore your Split AC\'s cooling performance.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
    border: 'border-cyan-400/20',
  },
  {
    icon: Zap,
    title: 'Split AC Water Jet Service',
    description: 'High-pressure water jet cleaning removes dust, mold, and bacteria from your Split AC for fresh, healthy air.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/20',
  },
  {
    icon: Waves,
    title: 'Split AC Foam Water Jet Service',
    description: 'Advanced foam water jet cleaning for Split ACs — deep sanitization, removes grease, mold, and allergens for peak performance.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/20',
  },
  {
    icon: Shield,
    title: 'Split AC AMC (Annual Maintenance)',
    description: 'Annual Maintenance Contract for worry-free Split AC performance all year round. Best value.',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/20',
  },
];

export default function Services() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-cyan/10 border border-electric-cyan/20 mb-4">
            <Wrench className="w-4 h-4 text-electric-cyan" />
            <span className="text-electric-cyan text-sm font-semibold uppercase tracking-wide">What We Do</span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl text-deep-blue-800 mb-4">
            Our Split AC Services
          </h2>
          <p className="text-deep-blue-400 text-lg max-w-2xl mx-auto">
            Complete Split AC solutions for homes and businesses across Ahmedabad & Gandhinagar
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`card-hover bg-white rounded-2xl p-7 border ${service.border} shadow-card group cursor-default`}
              >
                <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={`w-7 h-7 ${service.color}`} strokeWidth={1.8} />
                </div>
                <h3 className="font-heading font-700 text-xl text-deep-blue-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-deep-blue-400 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => scrollTo('contact')}
            className="btn-cyan px-10 py-4 rounded-2xl text-base font-bold shadow-cyan inline-flex items-center gap-2"
          >
            Book a Split AC Service Now
          </button>
        </div>
      </div>
    </section>
  );
}
