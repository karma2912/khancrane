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
    // Google Maps doesn't know the society name, so the map points at the
    // landmark opposite it: IndianOil (Garuda) Petrol Pump, Kandivali West.
    // placeUrl opens that Google Maps listing (icon in footer + contact page);
    // coordinates centre the contact page background map on it.
    // To point at your own listing later, paste its Share link into placeUrl.
    placeUrl: "https://maps.google.com/?cid=10046355314720553571",
    coordinates: "19.205425,72.828018",
    mapQuery: "IndianOil Petrol Pump, Charkop, Kandivali West, Mumbai 400067",
    city: "Mumbai",
    postalCode: "400067",
    region: "Maharashtra",
    country: "IN",
  },
};

export const fullAddress = () => BUSINESS.address.display;

const mapTarget = () => BUSINESS.address.coordinates || BUSINESS.address.mapQuery;

// Opens Google Maps (the app on phones) at the location.
export const mapLinkUrl = () =>
  BUSINESS.address.placeUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapTarget())}`;

export const mapEmbedUrl = () =>
  `https://maps.google.com/maps?q=${encodeURIComponent(mapTarget())}&hl=en&z=17&output=embed`;

// `e164` is used in tel:/wa.me links, `display` is what people read.
export const PHONES = {
  primary: { e164: "+919967519974", display: "+91 99675 19974", whatsapp: true },
  secondary: { e164: "+918369594756", display: "+91 83695 94756", whatsapp: false },
};

export const telHref = (phone) => `tel:${phone.e164}`;
export const whatsappHref = (phone = PHONES.primary) =>
  `https://wa.me/${phone.e164.replace(/\D/g, "")}`;
