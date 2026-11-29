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
    street: "Room No Cen-288, Khan Galli, Charkop",
    locality: "Kandivali West",
    city: "Mumbai",
    postalCode: "400067",
    region: "Maharashtra",
    country: "IN",
  },
};

export const fullAddress = () => {
  const a = BUSINESS.address;
  return `${a.street}, ${a.locality}, ${a.city} ${a.postalCode}`;
};

// `e164` is used in tel:/wa.me links, `display` is what people read.
export const PHONES = {
  primary: { e164: "+919967519974", display: "+91 99675 19974", whatsapp: true },
  secondary: { e164: "+918369594756", display: "+91 83695 94756", whatsapp: false },
};

export const telHref = (phone) => `tel:${phone.e164}`;
export const whatsappHref = (phone = PHONES.primary) =>
  `https://wa.me/${phone.e164.replace(/\D/g, "")}`;
