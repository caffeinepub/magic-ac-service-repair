import { IndianRupee, Waves, Zap, Wrench, Wind, ArrowDown, Droplets, Sofa, Layers, Armchair, BedDouble } from 'lucide-react';

const acPrices = [
  {
    icon: Zap,
    service: 'AC Water Jet Service',
    price: '₹499',
    note: 'Per Split AC unit',
    color: 'text-yellow-500',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/30',
    highlight: false,
  },
  {
    icon: Waves,
    service: 'AC Foam Water Jet Service',
    price: '₹599',
    note: 'Per Split AC unit',
    color: 'text-purple-500',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/30',
    highlight: true,
  },
  {
    icon: Wrench,
    service: 'AC Repair',
    price: '₹200',
    note: 'Starting from',
    color: 'text-blue-500',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/30',
    highlight: false,
  },
  {
    icon: Wind,
    service: 'AC Installation',
    price: '₹1,499',
    note: 'Per Split AC unit',
    color: 'text-electric-cyan',
    bg: 'bg-electric-cyan/10',
    border: 'border-electric-cyan/30',
    highlight: false,
  },
  {
    icon: ArrowDown,
    service: 'AC Uninstallation',
    price: '₹599',
    note: 'Per Split AC unit',
    color: 'text-orange-500',
    bg: 'bg-orange-400/10',
    border: 'border-orange-400/30',
    highlight: false,
  },
  {
    icon: Droplets,
    service: 'AC Gas Refilling',
    price: '₹3,499',
    note: 'Per Split AC unit',
    color: 'text-cyan-500',
    bg: 'bg-cyan-400/10',
    border: 'border-cyan-400/30',
    highlight: false,
  },
];

const upholsteryPrices = [
  {
    icon: Sofa,
    service: 'Sofa Deep Cleaning',
    price: '₹90',
    note: 'Per running foot',
    color: 'text-electric-cyan',
    bg: 'bg-electric-cyan/10',
    border: 'border-electric-cyan/30',
    highlight: true,
  },
  {
    icon: Layers,
    service: 'Carpet Deep Cleaning',
    price: 'On Request',
    note: 'Based on carpet size',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/30',
    highlight: false,
  },
  {
    icon: Armchair,
    service: 'Chair Deep Cleaning',
    price: 'On Request',
    note: 'Per chair',
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
    border: 'border-amber-400/30',
    highlight: false,
  },
  {
    icon: BedDouble,
    service: 'Mattress Deep Cleaning',
    price: 'On Request',
    note: 'Based on mattress size',
    color: 'text-pink-400',
    bg: 'bg-pink-400/10',
    border: 'border-pink-400/30',
    highlight: false,
  },
];

function PriceCard({
  item,
  onBook,
}: {
  item: (typeof acPrices)[0];
  onBook: () => void;
}) {
  const Icon = item.icon;
  return (
    <div
      className={`relative card-hover rounded-2xl p-6 border ${item.border} ${
        item.highlight
          ? 'bg-white/10 backdrop-blur-sm ring-2 ring-electric-cyan/50'
          : 'bg-white/5 backdrop-blur-sm'
      } group`}
    >
      {item.highlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-electric-cyan text-deep-blue-900 text-xs font-bold shadow-cyan whitespace-nowrap">
            ⭐ Best Price
          </span>
        </div>
      )}

      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}
        >
          <Icon className={`w-6 h-6 ${item.color}`} strokeWidth={1.8} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-semibold text-white text-base leading-snug mb-1">
            {item.service}
          </h3>
          <p className="text-white/50 text-xs">{item.note}</p>
        </div>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <div>
          {item.note === 'Starting from' && (
            <span className="text-white/50 text-xs block mb-0.5">Starting from</span>
          )}
          <span className={`font-heading font-black text-3xl ${item.color}`}>{item.price}</span>
        </div>
        <button
          onClick={onBook}
          className="btn-cyan px-4 py-2 rounded-xl text-xs font-bold"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

export default function PriceList() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-hero-gradient relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(oklch(0.78 0.16 195) 1px, transparent 1px), linear-gradient(90deg, oklch(0.78 0.16 195) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-cyan/10 border border-electric-cyan/30 mb-4">
            <IndianRupee className="w-4 h-4 text-electric-cyan" />
            <span className="text-electric-cyan text-sm font-semibold uppercase tracking-wide">
              Transparent Pricing
            </span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Service Price List
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Affordable AC &amp; cleaning services with no hidden charges — what you see is what you pay
          </p>
        </div>

        {/* AC Price Cards */}
        <div className="mb-10">
          <h3 className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-5 flex items-center gap-2">
            <Wind className="w-4 h-4 text-electric-cyan" />
            Split AC Services
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {acPrices.map((item) => (
              <PriceCard key={item.service} item={item} onBook={() => scrollTo('contact')} />
            ))}
          </div>
        </div>

        {/* Upholstery Price Cards */}
        <div className="mb-10">
          <h3 className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-5 flex items-center gap-2">
            <Sofa className="w-4 h-4 text-electric-cyan" />
            Sofa &amp; Upholstery Cleaning
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {upholsteryPrices.map((item) => (
              <PriceCard key={item.service} item={item} onBook={() => scrollTo('contact')} />
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <div className="text-center mt-10">
          <p className="text-white/40 text-sm mb-6">
            * AC prices are for Split AC units. Sofa cleaning is ₹90 per running foot for deep cleaning.
            <br className="hidden sm:block" />
            Final price may vary based on condition and location. Call us for a free estimate.
          </p>
          <button
            onClick={() => scrollTo('contact')}
            className="btn-cyan px-10 py-4 rounded-2xl text-base font-bold shadow-cyan inline-flex items-center gap-2"
          >
            <IndianRupee className="w-5 h-5" />
            Get a Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}
