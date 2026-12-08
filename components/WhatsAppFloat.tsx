import { MessageCircle } from "lucide-react";
import { contacts } from "@/data/contacts";

export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={contacts[1].href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} />
    </a>
  );
}
