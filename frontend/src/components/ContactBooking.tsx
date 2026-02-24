import { useState } from 'react';
import { Phone, MessageCircle, Clock, MapPin, Send, CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const serviceTypes = [
  // AC Services
  'Split AC Water Jet Service',
  'Split AC Foam Water Jet Service',
  'Split AC Repair',
  'Split AC Installation',
  'Split AC Uninstallation',
  'Split AC Gas Refilling',
  'Annual Maintenance Contract (AMC)',
  // Upholstery / Cleaning Services
  'Sofa Deep Cleaning',
  'Carpet Deep Cleaning',
  'Chair Deep Cleaning',
  'Mattress Deep Cleaning',
];

const businessHours = [
  { day: 'Monday – Saturday', time: '8:00 AM – 8:00 PM' },
  { day: 'Sunday', time: '9:00 AM – 6:00 PM' },
  { day: 'Emergency Service', time: '24/7 Available' },
];

interface FormData {
  name: string;
  phone: string;
  area: string;
  service: string;
}

export default function ContactBooking() {
  const [form, setForm] = useState<FormData>({ name: '', phone: '', area: '', service: '' });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.replace(/\s/g, '')))
      newErrors.phone = 'Enter a valid 10-digit phone number';
    if (!form.area.trim()) newErrors.area = 'Area is required';
    if (!form.service) newErrors.service = 'Please select a service';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = encodeURIComponent(
      `Hello Magic AC Service!\n\nName: ${form.name}\nPhone: ${form.phone}\nArea: ${form.area}\nService: ${form.service}\n\nPlease confirm my booking.`
    );
    window.open(`https://wa.me/918000262644?text=${message}`, '_blank');
    setSubmitted(true);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-hero-gradient relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(oklch(0.78 0.16 195) 1px, transparent 1px), linear-gradient(90deg, oklch(0.78 0.16 195) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-cyan/10 border border-electric-cyan/30 mb-4">
            <Phone className="w-4 h-4 text-electric-cyan" />
            <span className="text-electric-cyan text-sm font-semibold uppercase tracking-wide">Get In Touch</span>
          </div>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Book a Service
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Fill the form below or call/WhatsApp us directly — we'll confirm your booking instantly
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Phone */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-electric-cyan/20 flex items-center justify-center animate-shake">
                  <Phone className="w-6 h-6 text-electric-cyan" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Call Us</p>
                  <a
                    href="tel:8000262644"
                    className="text-white font-heading font-bold text-xl hover:text-electric-cyan transition-colors"
                  >
                    80002 62644
                  </a>
                </div>
              </div>
              <a
                href="tel:8000262644"
                className="animate-shake btn-cyan w-full py-3 rounded-xl font-bold text-center flex items-center justify-center gap-2 text-sm"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>

            {/* WhatsApp */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-400/20 flex items-center justify-center animate-glow-pulse">
                  <MessageCircle className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">WhatsApp</p>
                  <span className="text-white font-heading font-bold text-xl">80002 62644</span>
                </div>
              </div>
              <a
                href="https://wa.me/918000262644"
                target="_blank"
                rel="noopener noreferrer"
                className="animate-glow-pulse w-full py-3 rounded-xl font-bold text-center flex items-center justify-center gap-2 text-sm bg-green-500 hover:bg-green-400 text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Business Hours */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yellow-400/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-400" />
                </div>
                <h3 className="text-white font-heading font-semibold">Business Hours</h3>
              </div>
              <div className="space-y-3">
                {businessHours.map((item) => (
                  <div key={item.day} className="flex justify-between items-center">
                    <span className="text-white/60 text-sm">{item.day}</span>
                    <span className="text-electric-cyan text-sm font-semibold">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-electric-cyan/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-electric-cyan" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Service Area</p>
                  <p className="text-white font-semibold">Ahmedabad &amp; Gandhinagar</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-7 lg:p-10 shadow-card-hover">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-deep-blue-800 mb-3">
                    Booking Sent!
                  </h3>
                  <p className="text-deep-blue-400 mb-6">
                    Your booking request has been sent via WhatsApp. We'll confirm shortly!
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', area: '', service: '' }); }}
                    className="btn-cyan px-8 py-3 rounded-xl font-bold"
                  >
                    Book Another Service
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-heading font-bold text-2xl text-deep-blue-800 mb-2">
                    Book Now
                  </h3>
                  <p className="text-deep-blue-400 text-sm mb-7">
                    Fill in your details and we'll get back to you within minutes
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                      <Label htmlFor="name" className="text-deep-blue-700 font-semibold text-sm mb-1.5 block">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className={`h-12 rounded-xl border-deep-blue-100 focus:border-electric-cyan focus:ring-electric-cyan/20 ${errors.name ? 'border-red-400' : ''}`}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                      <Label htmlFor="phone" className="text-deep-blue-700 font-semibold text-sm mb-1.5 block">
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your 10-digit phone number"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className={`h-12 rounded-xl border-deep-blue-100 focus:border-electric-cyan focus:ring-electric-cyan/20 ${errors.phone ? 'border-red-400' : ''}`}
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>

                    {/* Area */}
                    <div>
                      <Label htmlFor="area" className="text-deep-blue-700 font-semibold text-sm mb-1.5 block">
                        Your Area *
                      </Label>
                      <Input
                        id="area"
                        type="text"
                        placeholder="e.g. Nikol, Naroda, Bapunagar..."
                        value={form.area}
                        onChange={(e) => handleChange('area', e.target.value)}
                        className={`h-12 rounded-xl border-deep-blue-100 focus:border-electric-cyan focus:ring-electric-cyan/20 ${errors.area ? 'border-red-400' : ''}`}
                      />
                      {errors.area && <p className="text-red-500 text-xs mt-1">{errors.area}</p>}
                    </div>

                    {/* Service Type */}
                    <div>
                      <Label className="text-deep-blue-700 font-semibold text-sm mb-1.5 block">
                        Service Type *
                      </Label>
                      <Select
                        value={form.service}
                        onValueChange={(val) => handleChange('service', val)}
                      >
                        <SelectTrigger
                          className={`h-12 rounded-xl border-deep-blue-100 focus:border-electric-cyan focus:ring-electric-cyan/20 ${errors.service ? 'border-red-400' : ''}`}
                        >
                          <SelectValue placeholder="Select a service..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="__ac_header__" disabled className="text-xs font-bold text-gray-400 uppercase tracking-wider cursor-default">
                            — AC Services —
                          </SelectItem>
                          {serviceTypes.slice(0, 7).map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                          <SelectItem value="__cleaning_header__" disabled className="text-xs font-bold text-gray-400 uppercase tracking-wider cursor-default">
                            — Sofa &amp; Cleaning Services —
                          </SelectItem>
                          {serviceTypes.slice(7).map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="btn-cyan w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 mt-2"
                    >
                      <Send className="w-5 h-5" />
                      Send Booking via WhatsApp
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
