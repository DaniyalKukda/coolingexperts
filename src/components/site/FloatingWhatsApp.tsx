import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-whatsapp text-white shadow-[0_10px_30px_-6px_oklch(0.65_0.18_145_/_0.55)] hover:scale-110 transition-transform"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="absolute inset-0 rounded-full animate-ping bg-whatsapp/40" />
    </a>
  );
}
