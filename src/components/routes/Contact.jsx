import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import { PHONES, fullAddress, mapEmbedUrl, mapLinkUrl } from "../../config/business";
import { PhoneLink, WhatsAppLink } from "../layout/ContactLinks";
import { usePageMeta } from "../../hooks/usePageMeta";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";

const EQUIPMENT_OPTIONS = [
  "Hydra Crane",
  "Farana Crane",
  "Mobile Crane",
  "Hydraulic Crane",
  "Forklift",
  "JCB",
  "Clip Service",
  "Not sure / need advice",
];

// Accepts "98xxxxxxxx", "+91 98xxx xxxxx", "098xxxxxxxx" -> 10 digits, else null.
const normalizePhone = (raw) => {
  let digits = String(raw).replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^\d{10}$/.test(digits) ? digits : null;
};

const todayIso = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

const newLeadId = () =>
  (typeof crypto !== "undefined" && crypto.randomUUID?.()) ||
  `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

const inputClass =
  "w-full bg-white rounded border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 text-base outline-none text-gray-800 py-2 px-3 transition-colors duration-200";
const labelClass = "block leading-7 text-sm text-gray-700";

const Contact = () => {
  usePageMeta({
    title: "Contact SK Crane Services | Call or WhatsApp 24/7",
    description:
      "Call or WhatsApp +91 99675 19974 for crane hire in Mumbai, we reply within minutes. Gandhi Nagar, Charkop, Kandivali West, opp. Garuda Petrol Pump, Mumbai 400067.",
    path: "/contact",
  });
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    const phone = normalizePhone(data.phone);
    if (!phone) {
      setPhoneError("Please enter a 10-digit mobile number.");
      form.elements.phone.focus();
      return;
    }
    setPhoneError("");

    if (!WEB3FORMS_KEY) {
      console.error("VITE_WEB3FORMS_KEY is not set; the form cannot be sent.");
      setError("Sorry, the form isn't working right now. Please call or WhatsApp us instead.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          phone: `+91 ${phone}`,
          access_key: WEB3FORMS_KEY,
          subject: `New enquiry: ${data.equipment || "crane"} in ${data.area || "Mumbai"}`,
          from_name: "SK Crane Services website",
        }),
      }).then((r) => r.json());

      if (res.success) {
        navigate("/thank-you", { state: { leadId: newLeadId(), equipment: data.equipment } });
        return;
      }
      console.error("Web3Forms error:", res);
      setError("Sorry, your message could not be sent. Please call or WhatsApp us instead.");
    } catch (err) {
      console.error("Web3Forms request failed:", err);
      setError("Network problem, your message was not sent. Please call or WhatsApp us instead.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <section className="text-gray-700 relative">
        <div className="absolute inset-0 bg-gray-300 overflow-hidden">
          {/* Shifted up 80px so the embed's "Open in Maps" button is out of view */}
          <iframe
            width="100%"
            frameBorder="0"
            className="absolute left-0 w-full -top-20 h-[calc(100%+5rem)]"
            loading="lazy"
            title="Map: SK Crane Services, Charkop, Kandivali West"
            src={mapEmbedUrl()}
            style={{ filter: "grayscale(1) contrast(1.2) opacity(0.4)" }}
          ></iframe>
        </div>
        <div className="container px-5 py-12 md:py-24 mx-auto flex">
          <div className="lg:w-1/3 md:w-1/2 bg-white rounded-lg p-6 md:p-8 flex flex-col md:ml-auto w-full relative z-10 shadow-md">
            <h1 className="text-gray-900 text-2xl mb-1 font-semibold">Contact Us</h1>
            <p className="leading-relaxed mb-4 text-gray-700">
              We reply on WhatsApp/phone within minutes.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <PhoneLink
                placement="contact_page"
                className="flex items-center justify-center gap-2 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 font-semibold text-[#1b273a]"
              >
                <FaPhoneAlt aria-hidden="true" /> Call
              </PhoneLink>
              <WhatsAppLink
                placement="contact_page"
                className="flex items-center justify-center gap-2 py-2 rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] font-semibold text-[#0b3d1e]"
              >
                <FaWhatsapp aria-hidden="true" /> WhatsApp
              </WhatsAppLink>
            </div>
            <p className="text-sm text-gray-700 mb-1">
              {PHONES.primary.display} (calls &amp; WhatsApp) · {PHONES.secondary.display} (calls)
            </p>
            <p className="text-sm text-gray-700 mb-6 flex items-start gap-2">
              <a
                href={mapLinkUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 mt-1 text-yellow-700 hover:text-[#1b273a] transition"
                aria-label="Open location in Google Maps"
                title="Open in Google Maps"
              >
                <FaMapMarkerAlt aria-hidden="true" />
              </a>
              <span>{fullAddress()}</span>
            </p>

            <form onSubmit={onSubmit}>
              {/* Web3Forms honeypot: hidden from people, bots tick it */}
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

              <div className="mb-4">
                <label htmlFor="name" className={labelClass}>Name *</label>
                <input type="text" id="name" name="name" autoComplete="name" className={inputClass} required />
              </div>
              <div className="mb-4">
                <label htmlFor="phone" className={labelClass}>Mobile number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="10-digit mobile number"
                  aria-invalid={phoneError ? "true" : undefined}
                  aria-describedby={phoneError ? "phone-error" : undefined}
                  onInput={() => phoneError && setPhoneError("")}
                  className={inputClass}
                  required
                />
                {phoneError && (
                  <p id="phone-error" className="text-sm text-red-700 mt-1">{phoneError}</p>
                )}
              </div>
              <div className="mb-4">
                <label htmlFor="area" className={labelClass}>Area / site location *</label>
                <input
                  type="text"
                  id="area"
                  name="area"
                  placeholder="e.g. Kandivali West"
                  autoComplete="address-level3"
                  className={inputClass}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="equipment" className={labelClass}>Equipment needed *</label>
                <select id="equipment" name="equipment" className={inputClass} required defaultValue="">
                  <option value="" disabled>Select equipment</option>
                  {EQUIPMENT_OPTIONS.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label htmlFor="date_needed" className={labelClass}>Date needed</label>
                <input type="date" id="date_needed" name="date_needed" min={todayIso()} className={inputClass} />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className={labelClass}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Load weight, site details, timing…"
                  className={`${inputClass} h-28 resize-none`}
                ></textarea>
              </div>
              <button
                type="submit"
                className={`w-full text-[#1b273a] font-semibold ${
                  isSubmitting ? "bg-yellow-600 cursor-not-allowed" : "bg-yellow-500 hover:bg-yellow-600"
                } border-0 py-3 px-6 focus:outline-none rounded text-lg transition-colors duration-200`}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Enquiry"}
              </button>
              {error && (
                <p role="alert" className="text-sm text-red-700 mt-3">{error}</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
