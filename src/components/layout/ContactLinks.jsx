import { PHONES, telHref, whatsappHref } from "../../config/business";
import { trackCall, trackWhatsApp } from "../../lib/tracking";

// Every tel: and wa.me link on the site goes through these two components,
// so numbers stay consistent and every click is tracked.

export const PhoneLink = ({ phone = PHONES.primary, placement, children, onClick, ...rest }) => (
  <a
    href={telHref(phone)}
    onClick={(e) => {
      trackCall(placement);
      onClick?.(e);
    }}
    {...rest}
  >
    {children ?? phone.display}
  </a>
);

export const WhatsAppLink = ({ placement, children, onClick, ...rest }) => (
  <a
    href={whatsappHref()}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => {
      trackWhatsApp(placement);
      onClick?.(e);
    }}
    {...rest}
  >
    {children}
  </a>
);
