// Single source of truth for business facts shown on the site.
// Change a number or address here and every link/label updates.

export const SITE_URL = "https://skcraneservice.in";

export const BUSINESS = {
  name: "SK Crane Services",
  email: "khancraneservice53@gmail.com",
  foundedYear: 2011,
  experienceLabel: "15+ years",
  sinceLabel: "Since 2011",
  projectsLabel: "1000+",
  maxCapacityLabel: "14 tonnes",
  address: {
    // Shown on the site exactly as written (footer, contact page).
    display:
      "GANDHI NGR RAHIVASI SEVA SOCIETY GANDHI NGR, CHARKOP, KANDIVLI(W) OPP.GARUDA PETROL PUMP GALLI MUMBAI 400067",
    // Google Maps can't geocode the society name, so the map searches for the
    // lane it is on (opposite Garuda Petrol Pump, Charkop).
    mapQuery: "Garuda Petrol Pump Ln, Charkop, Kandivali West, Mumbai 400067",
    city: "Mumbai",
    postalCode: "400067",
    region: "Maharashtra",
    country: "IN",
  },
};

export const fullAddress = () => BUSINESS.address.display;

export const mapEmbedUrl = () =>
  `https://maps.google.com/maps?q=${encodeURIComponent(BUSINESS.address.mapQuery)}&hl=en&z=16&output=embed`;

// `e164` is used in tel:/wa.me links, `display` is what people read.
export const PHONES = {
  primary: { e164: "+919967519974", display: "+91 99675 19974", whatsapp: true },
  secondary: { e164: "+918369594756", display: "+91 83695 94756", whatsapp: false },
};

export const telHref = (phone) => `tel:${phone.e164}`;
export const whatsappHref = (phone = PHONES.primary) =>
  `https://wa.me/${phone.e164.replace(/\D/g, "")}`;
