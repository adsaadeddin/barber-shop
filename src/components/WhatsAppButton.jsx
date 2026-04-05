import { MessageCircle } from "lucide-react";
import { SOCIAL } from "../constants/content";

export default function WhatsAppButton() {
  return (
    <a
      href={SOCIAL.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] rounded-full flex items-center justify-center shadow-lg shadow-black/30 transition-all hover:scale-110"
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </a>
  );
}
