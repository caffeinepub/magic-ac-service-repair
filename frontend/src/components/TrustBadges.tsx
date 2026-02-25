import { Award, Users, Clock, BadgeCheck, Settings, IndianRupee } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../i18n/translations';

const badgeIcons = [Award, Users, Clock, BadgeCheck, Settings, IndianRupee];
const badgeColors = [
  { color: 'text-electric-cyan', bg: 'bg-electric-cyan/10' },
  { color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { color: 'text-green-400', bg: 'bg-green-400/10' },
  { color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  { color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { color: 'text-orange-400', bg: 'bg-orange-400/10' },
];

export default function TrustBadges() {
  const { language } = useLanguage();
  const t = translations[language].trustBadges;

  return (
    <section className="py-20 lg:py-28 bg-section-gradient relative overflow-hidden">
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
            <span className="text-electric-cyan text-sm font-semibold uppercase tracking-wide">{t.badge}</span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl text-deep-blue-800 mb-4">
            {t.heading}
          </h2>
          <p className="text-deep-blue-400 text-lg max-w-2xl mx-auto">
            {t.subheading}
          </p>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {t.items.map((badge, index) => {
            const Icon = badgeIcons[index];
            const colors = badgeColors[index];
            return (
              <div
                key={badge.label}
                className="card-hover bg-white rounded-2xl border border-deep-blue-100 p-5 text-center group shadow-card"
              >
                <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={`w-6 h-6 ${colors.color}`} strokeWidth={1.8} />
                </div>
                <div className={`font-heading font-black text-xl ${colors.color} mb-1`}>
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
