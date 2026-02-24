import { Phone, MessageCircle, ChevronDown, Star, CheckCircle } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden pt-16 lg:pt-20"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, oklch(0.78 0.16 195), transparent)' }} />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, oklch(0.78 0.16 195), transparent)' }} />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(oklch(0.78 0.16 195) 1px, transparent 1px), linear-gradient(90deg, oklch(0.78 0.16 195) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
        {/* Snowflake dots */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-20"
            style={{
              background: 'oklch(0.78 0.16 195)',
              top: `${10 + (i * 7.5) % 80}%`,
              left: `${5 + (i * 8.3) % 90}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-cyan/10 border border-electric-cyan/30 mb-6">
              <Star className="w-4 h-4 text-electric-cyan fill-current" />
              <span className="text-electric-cyan text-sm font-semibold">
                #1 Split AC Service in Ahmedabad & Gandhinagar
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
              Magic AC{' '}
              <span className="text-gradient-cyan">Service</span>
              <br />& Repair
            </h1>

            <p className="text-white/70 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Fast, reliable & affordable <span className="text-electric-cyan font-semibold">Split AC</span> services across{' '}
              <span className="text-electric-cyan font-semibold">Ahmedabad</span> &{' '}
              <span className="text-electric-cyan font-semibold">Gandhinagar</span>.
              Same-day service available!
            </p>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
              {['Same Day Service', 'Certified Technicians', 'Split AC Specialist'].map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-white/80 text-sm">
                  <CheckCircle className="w-4 h-4 text-electric-cyan flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollTo('contact')}
                className="btn-cyan px-8 py-4 rounded-2xl text-lg font-bold shadow-cyan-lg flex items-center justify-center gap-2"
              >
                Book Now
                <ChevronDown className="w-5 h-5" />
              </button>
              <a
                href="tel:8000262644"
                className="animate-shake flex items-center justify-center gap-3 px-8 py-4 rounded-2xl border-2 border-white/20 text-white font-bold text-lg hover:border-electric-cyan hover:text-electric-cyan transition-all duration-200 bg-white/5 hover:bg-white/10"
              >
                <Phone className="w-5 h-5" />
                80002 62644
              </a>
            </div>

            {/* WhatsApp quick link */}
            <div className="mt-6 flex justify-center lg:justify-start">
              <a
                href="https://wa.me/918000262644"
                target="_blank"
                rel="noopener noreferrer"
                className="animate-glow-pulse inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-500/20 border border-green-400/30 text-white/80 hover:text-white transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4 text-green-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-3xl blur-3xl opacity-20"
                style={{ background: 'oklch(0.78 0.16 195)' }} />
              <img
                src="/assets/generated/technician-illustration.dim_600x400.png"
                alt="Split AC Technician servicing air conditioner"
                className="relative rounded-3xl w-full max-w-lg object-cover shadow-2xl animate-float"
                style={{ boxShadow: '0 25px 60px oklch(0.78 0.16 195 / 0.2)' }}
              />
              {/* Floating stat cards */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-card-hover">
                <div className="text-deep-blue-800 font-heading font-black text-2xl">5000+</div>
                <div className="text-deep-blue-500 text-xs font-medium">Happy Customers</div>
              </div>
              <div className="absolute -top-4 -right-4 bg-electric-cyan rounded-2xl p-4 shadow-cyan">
                <div className="text-deep-blue-900 font-heading font-black text-2xl">10+</div>
                <div className="text-deep-blue-800 text-xs font-medium">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('services')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-electric-cyan transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
