import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../i18n/translations';

export default function FAQ() {
  const { language } = useLanguage();
  const t = translations[language].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'radial-gradient(circle, oklch(0.18 0.08 245) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-cyan/10 border border-electric-cyan/20 mb-4">
            <HelpCircle className="w-4 h-4 text-electric-cyan" />
            <span className="text-electric-cyan text-sm font-semibold uppercase tracking-wide">{t.badge}</span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl text-deep-blue-800 mb-4">
            {t.heading}
          </h2>
          <p className="text-deep-blue-400 text-lg max-w-2xl mx-auto">
            {t.subheading}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {t.items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-electric-cyan/40 shadow-md'
                    : 'border-deep-blue-100 shadow-card hover:border-electric-cyan/20'
                }`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className={`font-heading font-semibold text-base leading-snug transition-colors duration-200 ${
                    isOpen ? 'text-electric-cyan' : 'text-deep-blue-800 group-hover:text-deep-blue-900'
                  }`}>
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 transition-all duration-300 ${
                      isOpen ? 'rotate-180 text-electric-cyan' : 'text-deep-blue-400 group-hover:text-deep-blue-600'
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-5">
                    <div className="h-px bg-deep-blue-100 mb-4" />
                    <p className="text-deep-blue-500 text-sm leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA below FAQ */}
        <div className="text-center mt-12">
          <p className="text-deep-blue-400 text-sm mb-4">
            {language === 'en' && "Still have questions? We're here to help!"}
            {language === 'hi' && 'अभी भी प्रश्न हैं? हम मदद के लिए यहाँ हैं!'}
            {language === 'gu' && 'હજી પ્રશ્નો છે? અમે મદદ કરવા અહીં છીએ!'}
          </p>
          <a
            href="tel:8000262644"
            className="btn-cyan px-8 py-3.5 rounded-2xl text-sm font-bold shadow-cyan inline-flex items-center gap-2"
          >
            <HelpCircle className="w-4 h-4" />
            {language === 'en' && 'Call Us: 80002 62644'}
            {language === 'hi' && 'कॉल करें: 80002 62644'}
            {language === 'gu' && 'કૉલ કરો: 80002 62644'}
          </a>
        </div>
      </div>
    </section>
  );
}
