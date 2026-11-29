import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { PhoneLink, WhatsAppLink } from "./ContactLinks";

// Rendered exactly once, by Layout.
const FloatingContact = () => (
  <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-3">
    <WhatsAppLink
      placement="floating"
      className="w-14 h-14 flex items-center justify-center rounded-full shadow-lg bg-[#25D366] text-white hover:scale-110 transition-transform duration-300"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="w-8 h-8" aria-hidden="true" />
    </WhatsAppLink>
    <PhoneLink
      placement="floating"
      className="w-14 h-14 flex items-center justify-center rounded-full shadow-lg bg-yellow-500 text-[#1b273a] hover:bg-yellow-600 transition-colors duration-300"
      aria-label="Call us"
    >
      <FaPhoneAlt className="w-6 h-6" aria-hidden="true" />
    </PhoneLink>
  </div>
);

export default FloatingContact;
