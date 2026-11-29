import { PHONES, telHref, whatsappHref } from "../../config/business";

// Every tel: and wa.me link on the site goes through these two components,
// so numbers stay consistent (and click tracking has one place to live).

export const PhoneLink = ({ phone = PHONES.primary, placement, children, ...rest }) => (
  <a href={telHref(phone)} data-placement={placement} {...rest}>
    {children ?? phone.display}
  </a>
);

export const WhatsAppLink = ({ placement, children, ...rest }) => (
  <a
    href={whatsappHref()}
    target="_blank"
    rel="noopener noreferrer"
    data-placement={placement}
    {...rest}
  >
    {children}
  </a>
);
