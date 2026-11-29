//this is the footer component

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { BUSINESS, PHONES, fullAddress, mapLinkUrl } from "../../config/business";
import { PhoneLink, WhatsAppLink } from "../layout/ContactLinks";

const linkClass = "text-gray-400 hover:text-white transition";

const Footer = () => {
  return (
    <footer className="text-gray-300 py-12 px-6 md:px-16 pb-36 md:pb-12" style={{ backgroundColor: "#1b273a" }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-7"
      >
        <div>
          <h2 className="text-2xl font-bold text-white">SK Crane Services</h2>
          <p className="mt-3 text-gray-400">
            Providing top-quality crane services 24/7 for all your heavy lifting needs.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white">Quick Links</h3>
          <ul className="mt-3 space-y-2">
            <li><Link to="/" className={linkClass}>Home</Link></li>
            <li><Link to="/services" className={linkClass}>Services</Link></li>
            <li><Link to="/about" className={linkClass}>About Us</Link></li>
            <li><Link to="/contact" className={linkClass}>Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white">Contact Us</h3>
          <div className="mt-3 space-y-2">
            <p className="flex items-center space-x-2">
              <FaPhoneAlt className="text-gray-400 shrink-0" aria-hidden="true" />
              <PhoneLink phone={PHONES.primary} placement="footer" className={linkClass} />
            </p>
            <p className="flex items-center space-x-2">
              <FaWhatsapp className="text-gray-400 shrink-0" aria-hidden="true" />
              <WhatsAppLink placement="footer" className={linkClass}>
                WhatsApp {PHONES.primary.display}
              </WhatsAppLink>
            </p>
            <p className="flex items-center space-x-2">
              <FaPhoneAlt className="text-gray-400 shrink-0" aria-hidden="true" />
              <PhoneLink phone={PHONES.secondary} placement="footer_secondary" className={linkClass} />
            </p>
            <p className="flex items-center space-x-2">
              <FaEnvelope className="text-gray-400 shrink-0" aria-hidden="true" />
              <a href={`mailto:${BUSINESS.email}`} className={`${linkClass} break-all`}>
                {BUSINESS.email}
              </a>
            </p>
            <p className="flex items-start space-x-2">
              <a
                href={mapLinkUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 mt-1 text-gray-400 hover:text-yellow-500 transition"
                aria-label="Open location in Google Maps"
                title="Open in Google Maps"
              >
                <FaMapMarkerAlt aria-hidden="true" />
              </a>
              <span className="text-gray-400">{fullAddress()}</span>
            </p>
          </div>
        </div>
      </motion.div>
      <div className="text-center text-gray-400 mt-12 border-t border-gray-600 pt-6">
        <p className="text-white">
          &copy; {new Date().getFullYear()} {BUSINESS.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
