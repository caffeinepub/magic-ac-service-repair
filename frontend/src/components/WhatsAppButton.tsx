import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918000262644"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg animate-glow-pulse transition-transform hover:scale-110 active:scale-95"
      style={{ backgroundColor: '#25D366' }}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" strokeWidth={1.5} />
    </a>
  );
}
