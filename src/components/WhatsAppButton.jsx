import { MessageCircle } from "lucide-react";
import { company } from "../data/siteData.js";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={company.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Procare Maintenance Group on WhatsApp"
    >
      <MessageCircle size={23} aria-hidden="true" />
      <span>Chat with us</span>
    </a>
  );
}
