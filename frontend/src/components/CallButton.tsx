import { Phone } from 'lucide-react';

export default function CallButton() {
  return (
    <a
      href="tel:+918000262644"
      className="fixed bottom-24 right-4 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg animate-shake transition-transform hover:scale-110 active:scale-95"
      style={{
        background: 'linear-gradient(135deg, oklch(0.45 0.20 250), oklch(0.32 0.24 250))',
        boxShadow: '0 4px 20px oklch(0.45 0.20 250 / 0.5)',
      }}
      aria-label="Call us at 80002 62644"
      title="Call: 80002 62644"
    >
      <Phone className="w-7 h-7 text-white" strokeWidth={2.5} />
    </a>
  );
}
