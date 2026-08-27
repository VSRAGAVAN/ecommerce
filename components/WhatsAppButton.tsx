import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/916369948660?text=Hi%20RARA%20Customize,%20I%20want%20to%20order%20a%20custom%20product."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-24 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl transition hover:bg-emerald-600 sm:bottom-10"
      aria-label="WhatsApp chat"
    >
      <MessageCircle size={24} />
    </a>
  );
}
