import { Waves, Star } from 'lucide-react';

export default function ACJetGallery() {
  return (
    <section id="ac-jet-gallery" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-cyan/10 border border-electric-cyan/20 mb-4">
            <Waves className="w-4 h-4 text-electric-cyan" />
            <span className="text-electric-cyan text-sm font-semibold uppercase tracking-wide">Live Action</span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl text-deep-blue-800 mb-4">
            Split AC Jet Service in Action
          </h2>
          <p className="text-deep-blue-400 text-lg max-w-2xl mx-auto">
            Watch our expert technicians perform professional Split AC foam water jet cleaning — deep sanitization for maximum cooling efficiency
          </p>
        </div>

        {/* Action Images Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mb-12">
          <div className="relative rounded-2xl overflow-hidden shadow-card group">
            <img
              src="/assets/generated/ac-jet-action-1.dim_800x600.jpg"
              alt="Split AC foam water jet service in action - Magic AC Ahmedabad"
              className="w-full h-64 sm:h-72 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-blue-900/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-electric-cyan rounded-full">
                <Waves className="w-3.5 h-3.5 text-deep-blue-900" />
                <span className="text-deep-blue-900 text-xs font-bold">Split AC Foam Jet Cleaning</span>
              </div>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-card group">
            <img
              src="/assets/generated/ac-jet-action-2.dim_800x600.jpg"
              alt="Professional Split AC jet cleaning service - Magic AC Ahmedabad"
              className="w-full h-64 sm:h-72 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-blue-900/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-electric-cyan rounded-full">
                <Star className="w-3.5 h-3.5 text-deep-blue-900" />
                <span className="text-deep-blue-900 text-xs font-bold">Expert Split AC Technicians</span>
              </div>
            </div>
          </div>
        </div>

        {/* Before & After Comparison */}
        <div className="bg-deep-blue-50 rounded-3xl p-6 lg:p-10 border border-deep-blue-100">
          <div className="text-center mb-8">
            <h3 className="font-heading font-700 text-2xl lg:text-3xl text-deep-blue-800 mb-2">
              Before & After Results
            </h3>
            <p className="text-deep-blue-400 text-sm lg:text-base">
              See the dramatic difference our Split AC foam water jet service makes
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10">
            {/* Before */}
            <div className="flex flex-col items-center gap-4">
              <div className="relative w-full rounded-2xl overflow-hidden shadow-card">
                <img
                  src="/assets/generated/ac-before.dim_600x400.jpg"
                  alt="Split AC unit before foam water jet cleaning"
                  className="w-full h-56 sm:h-64 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center px-4 py-1.5 bg-red-500 text-white text-sm font-bold rounded-full shadow-lg">
                    ✗ Before
                  </span>
                </div>
              </div>
              <p className="text-deep-blue-400 text-sm text-center">
                Dirty Split AC coils, dust buildup, reduced airflow & cooling efficiency
              </p>
            </div>

            {/* After */}
            <div className="flex flex-col items-center gap-4">
              <div className="relative w-full rounded-2xl overflow-hidden shadow-card">
                <img
                  src="/assets/generated/ac-after.dim_600x400.jpg"
                  alt="Split AC unit after foam water jet cleaning"
                  className="w-full h-56 sm:h-64 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center px-4 py-1.5 bg-green-500 text-white text-sm font-bold rounded-full shadow-lg">
                    ✓ After
                  </span>
                </div>
              </div>
              <p className="text-deep-blue-400 text-sm text-center">
                Spotless Split AC coils, fresh air, restored cooling power & energy savings
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-8">
            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-cyan px-8 py-3.5 rounded-2xl text-sm font-bold shadow-cyan inline-flex items-center gap-2"
            >
              <Waves className="w-4 h-4" />
              Book Split AC Foam Jet Service
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
