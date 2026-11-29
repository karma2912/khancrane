import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaPhoneAlt, FaWhatsapp, FaCheckCircle } from "react-icons/fa";
import { PhoneLink, WhatsAppLink } from "../layout/ContactLinks";
import { PHONES } from "../../config/business";
import { trackLead } from "../../lib/tracking";
import { usePageMeta } from "../../hooks/usePageMeta";

const firedInMemory = new Set();

// True the first time it is called for a given lead id in this tab.
const claimLead = (id) => {
  const key = `lead_tracked_${id}`;
  if (firedInMemory.has(key)) return false;
  firedInMemory.add(key);
  try {
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, "1");
  } catch {
    /* storage blocked: the in-memory guard still prevents repeats */
  }
  return true;
};

const ThankYou = () => {
  usePageMeta({ title: "Thank You | SK Crane Services", noindex: true });
  const location = useLocation();
  const navigate = useNavigate();
  const leadId = location.state?.leadId;
  const equipment = location.state?.equipment;

  // Only a real form submission (which navigates here with a leadId) counts.
  // Visiting /thank-you directly, refreshing, or going back does not.
  useEffect(() => {
    if (!leadId) return;
    if (claimLead(leadId)) trackLead({ id: leadId, equipment });
    navigate(location.pathname, { replace: true, state: null });
  }, [leadId, equipment, navigate, location.pathname]);

  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-20 bg-gray-50">
      <FaCheckCircle className="w-14 h-14 text-green-600" aria-hidden="true" />
      <h1 className="mt-4 text-3xl md:text-4xl font-bold text-[#1b273a]">Thank you, we got your enquiry</h1>
      <p className="mt-4 text-gray-700 max-w-md">
        We reply on WhatsApp/phone within minutes. Need the crane urgently? Call or WhatsApp us now.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <PhoneLink
          placement="thank_you"
          className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-[#1b273a] font-semibold py-3 px-6 rounded-lg"
        >
          <FaPhoneAlt aria-hidden="true" /> Call {PHONES.primary.display}
        </PhoneLink>
        <WhatsAppLink
          placement="thank_you"
          className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-[#0b3d1e] font-semibold py-3 px-6 rounded-lg"
        >
          <FaWhatsapp aria-hidden="true" /> WhatsApp us
        </WhatsAppLink>
      </div>
      <Link to="/" className="mt-8 text-[#1b273a] underline">Back to homepage</Link>
    </section>
  );
};

export default ThankYou;
