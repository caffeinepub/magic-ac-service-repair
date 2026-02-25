export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918000262644"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg animate-glow-pulse transition-transform hover:scale-110 active:scale-95"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <img
        src="/assets/generated/whatsapp-icon.dim_64x64.png"
        alt="WhatsApp"
        className="w-14 h-14 rounded-full object-cover"
      />
    </a>
  );
}
