
import { MessageCircle } from "lucide-react";
import "../../styles/components/whatsapp.css";

function WhatsAppButton() {
  const phoneNumber = "918754054789";

  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle size={27} />
    </a>
  );
}

export default WhatsAppButton;
