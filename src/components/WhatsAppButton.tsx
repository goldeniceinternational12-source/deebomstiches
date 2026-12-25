import { MessageCircle } from "lucide-react";
import { openWhatsApp } from "../utils/whatsapp";

export default function WhatsAppButton() {
  return (
    <button
      onClick={() =>
        openWhatsApp(
          "Hello DeeBomStiches! I would like to make an enquiry."
        )
      }
      aria-label="Chat with DeeBomStiches on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110 hover:bg-[#1ebe5d]"
    >
      <MessageCircle size={28} />
    </button>
  );
}