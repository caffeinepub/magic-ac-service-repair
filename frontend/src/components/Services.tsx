import { Wind, Wrench, Droplets, Zap, Waves, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../i18n/translations';

const serviceIcons = [Wind, Wrench, Droplets, Zap, Waves, Shield];
const serviceColors = [
  { color: 'text-electric-cyan', bg: 'bg-electric-cyan/10', border: 'border-electric-cyan/20' },
  { color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20' },
  { color: 'text-cyan-400', bg: 'bg-cyan-400/10', border: 'border-cyan-400/20' },
  { color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' },
  { color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/20' },
  { color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20' },
];

export default function Services() {
  const { language } = useLanguage();
  const t = translations[language].services;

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
            <span className="text-electric-cyan text-sm font-semibold uppercase tracking-wide">{t.badge}</span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl text-deep-blue-800 mb-4">
            {t.heading}
          </h2>
          <p className="text-deep-blue-400 text-lg max-w-2xl mx-auto">
            {t.subheading}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {t.items.map((service, index) => {
            const Icon = serviceIcons[index];
            const colors = serviceColors[index];
            return (
              <div
                key={service.title}
                className={`card-hover bg-white rounded-2xl border ${colors.border} p-6 lg:p-7 group shadow-card`}
              >
                <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={`w-6 h-6 ${colors.color}`} strokeWidth={1.8} />
                </div>
                <h3 className="font-heading font-700 text-lg text-deep-blue-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-deep-blue-400 text-sm leading-relaxed">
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
            className="btn-cyan px-8 py-4 rounded-2xl text-base font-bold shadow-cyan inline-flex items-center gap-2"
          >
            <Wrench className="w-5 h-5" />
            {t.bookNow}
          </button>
        </div>
      </div>
    </section>
  );
}
