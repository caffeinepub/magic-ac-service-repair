import { Award, Users, Clock, BadgeCheck, Settings, IndianRupee } from 'lucide-react';

const badges = [
  {
    icon: Award,
    stat: '10+',
    label: 'Years Experience',
    desc: 'Trusted since 2014',
    color: 'text-electric-cyan',
    bg: 'bg-electric-cyan/10',
  },
  {
    icon: Users,
    stat: '5000+',
    label: 'Happy Customers',
    desc: 'Across Ahmedabad & Gandhinagar',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
  },
  {
    icon: Clock,
    stat: 'Same Day',
    label: 'Service',
    desc: 'Quick response guaranteed',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
  },
  {
    icon: BadgeCheck,
    stat: '100%',
    label: 'Certified Technicians',
    desc: 'Trained & verified Split AC experts',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
  },
  {
    icon: Settings,
    stat: 'All',
    label: 'Split AC Brands',
    desc: 'Daikin, Voltas, LG, Samsung & more',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
  {
    icon: IndianRupee,
    stat: 'Best',
    label: 'Affordable Pricing',
    desc: 'Transparent, no hidden charges',
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
  },
];

export default function TrustBadges() {
  return (
    <section className="py-20 lg:py-28 bg-section-gradient relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, oklch(0.18 0.08 245) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-cyan/10 border border-electric-cyan/20 mb-4">
            <BadgeCheck className="w-4 h-4 text-electric-cyan" />
            <span className="text-electric-cyan text-sm font-semibold uppercase tracking-wide">Why Choose Us</span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl text-deep-blue-800 mb-4">
            Why Magic AC?
          </h2>
          <p className="text-deep-blue-400 text-lg max-w-2xl mx-auto">
            We deliver excellence in every Split AC service call — your comfort is our commitment
          </p>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.label}
                className="card-hover bg-white rounded-2xl border border-deep-blue-100 p-5 text-center group shadow-card"
              >
                <div className={`w-12 h-12 rounded-xl ${badge.bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={`w-6 h-6 ${badge.color}`} strokeWidth={1.8} />
                </div>
                <div className={`font-heading font-black text-xl ${badge.color} mb-1`}>
                  {badge.stat}
                </div>
                <div className="text-deep-blue-800 font-semibold text-sm mb-1">
                  {badge.label}
                </div>
                <div className="text-deep-blue-400 text-xs leading-tight">
                  {badge.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
