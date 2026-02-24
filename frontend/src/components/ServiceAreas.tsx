import { MapPin, Zap, Star } from 'lucide-react';

const ahmedabadAreas = [
  'Satellite', 'Bopal', 'Prahlad Nagar', 'Vastrapur', 'Navrangpura',
  'Maninagar', 'Ghatlodia', 'Chandkheda', 'Nikol', 'Naroda',
  'Vastral', 'Thaltej', 'SG Highway', 'Shela', 'Motera',
  'Sabarmati', 'Vejalpur', 'Isanpur', 'Naranpura', 'Paldi',
  'Ellisbridge', 'Ambawadi', 'Bodakdev', 'Jodhpur', 'Gurukul',
  'Memnagar', 'Ranip', 'Bapunagar', 'Odhav', 'Vatva',
  'Rakhial', 'Gomtipur', 'Asarwa', 'Shahibaug', 'Kankaria',
  'Jamalpur', 'Dariapur', 'Kalupur', 'Behrampura', 'Gota',
  'New Ranip', 'Tragad', 'Nava Vadaj', 'Sola', 'Ghatlodiya',
  'Hiravadi', 'Kubernagar', 'Krishnanagar', 'Nana Chiloda', 'Hanspura', 'Kathvada',
];

// Priority same-day service areas
const priorityAreas = new Set([
  'Nikol', 'Naroda', 'Bapunagar', 'Hiravadi', 'Odhav',
  'Kubernagar', 'Krishnanagar', 'Vastral', 'Nana Chiloda', 'Hanspura', 'Kathvada',
]);

const gandhinagarAreas = [
  'Sector 1', 'Sector 2', 'Sector 3', 'Sector 4', 'Sector 5',
  'Sector 6', 'Sector 7', 'Sector 8', 'Sector 9', 'Sector 10',
  'Sector 11', 'Sector 12', 'Sector 13', 'Sector 14', 'Sector 15',
  'Sector 16', 'Sector 17', 'Sector 18', 'Sector 19', 'Sector 20',
  'Sector 21', 'Sector 22', 'Sector 23', 'Sector 24', 'Sector 25',
  'Sector 26', 'Sector 27', 'Sector 28', 'Sector 29', 'Sector 30',
  'Infocity', 'Adalaj', 'Kudasan', 'Sargasan', 'Pethapur',
  'Uvarsad', 'Koba', 'Bhat', 'Vavol', 'Randesan',
];

function AreaTag({ name }: { name: string }) {
  const isPriority = priorityAreas.has(name);

  if (isPriority) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-electric-cyan/15 border border-electric-cyan/50 rounded-full text-sm text-deep-blue-800 font-semibold cursor-default shadow-sm hover:bg-electric-cyan/25 transition-colors duration-150">
        <Star className="w-3 h-3 text-electric-cyan flex-shrink-0 fill-current" />
        {name}
      </span>
    );
  }

  return (
    <span className="area-tag inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-deep-blue-100 rounded-full text-sm text-deep-blue-600 font-medium hover:bg-electric-cyan/10 hover:border-electric-cyan/40 hover:text-deep-blue-800 cursor-default shadow-xs">
      <MapPin className="w-3 h-3 text-electric-cyan flex-shrink-0" />
      {name}
    </span>
  );
}

export default function ServiceAreas() {
  return (
    <section id="service-areas" className="py-20 lg:py-28 bg-section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-cyan/10 border border-electric-cyan/20 mb-4">
            <MapPin className="w-4 h-4 text-electric-cyan" />
            <span className="text-electric-cyan text-sm font-semibold uppercase tracking-wide">Coverage</span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl text-deep-blue-800 mb-4">
            Service Areas
          </h2>
          <p className="text-deep-blue-400 text-lg max-w-2xl mx-auto">
            We cover all major areas across Ahmedabad & Gandhinagar — fast response, every time
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Ahmedabad */}
          <div className="bg-white rounded-3xl p-7 lg:p-8 shadow-card border border-deep-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-electric-cyan/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-electric-cyan" />
              </div>
              <div>
                <h3 className="font-heading font-700 text-xl text-deep-blue-800">Ahmedabad</h3>
                <p className="text-deep-blue-400 text-sm">{ahmedabadAreas.length}+ areas covered</p>
              </div>
            </div>

            {/* Same-Day Callout */}
            <div className="flex items-center gap-2 px-4 py-2.5 bg-electric-cyan/10 border border-electric-cyan/30 rounded-xl mb-5">
              <Zap className="w-4 h-4 text-electric-cyan flex-shrink-0" />
              <span className="text-deep-blue-800 text-sm font-semibold">
                ⚡ Same-Day Service Guaranteed in Priority Zones
              </span>
            </div>

            {/* Priority legend */}
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-3.5 h-3.5 text-electric-cyan fill-current" />
              <span className="text-deep-blue-500 text-xs font-medium">Highlighted = Same-Day Priority Zone</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {ahmedabadAreas.map((area) => (
                <AreaTag key={area} name={area} />
              ))}
            </div>
          </div>

          {/* Gandhinagar */}
          <div className="bg-white rounded-3xl p-7 lg:p-8 shadow-card border border-deep-blue-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-400/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-heading font-700 text-xl text-deep-blue-800">Gandhinagar</h3>
                <p className="text-deep-blue-400 text-sm">{gandhinagarAreas.length}+ areas covered</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {gandhinagarAreas.map((area) => (
                <AreaTag key={area} name={area} />
              ))}
            </div>
          </div>
        </div>

        {/* SEO text block */}
        <div className="mt-10 text-center">
          <p className="text-deep-blue-400 text-sm max-w-3xl mx-auto leading-relaxed">
            Magic AC Service & Repair provides expert AC installation, repair, gas refilling, jet pump deep cleaning,
            AC foam water jet service, and AMC services across all areas of Ahmedabad and Gandhinagar.
            Same-day service available in Nikol, Naroda, Bapunagar, Hiravadi, Odhav, Kubernagar, Krishnanagar, Vastral, Nana Chiloda, Hanspura & Kathvada.
            Call <a href="tel:8000262644" className="text-electric-cyan font-semibold hover:underline">80002 62644</a> for same-day service.
          </p>
        </div>
      </div>
    </section>
  );
}
