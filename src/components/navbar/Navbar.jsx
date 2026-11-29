import Img from "../layout/Img";
import { logo as kcLogo } from "../../assets/images";
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaBars, FaTimes, FaPhoneVolume } from "react-icons/fa";
import { PHONES } from "../../config/business";
import { PhoneLink } from "../layout/ContactLinks";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 md:py-4">
          <Link to="/" className="flex items-center" onClick={close}>
            <Img
              image={kcLogo}
              sizes="96px"
              priority
              className="h-16 w-16 md:h-24 md:w-24"
              width="96"
              height="96"
              alt="SK Crane Services logo"
            />
            <span className="ml-3 text-xl md:text-2xl font-semibold">SK CRANE SERVICES</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center">
              <FaPhoneVolume className="text-2xl mr-2" aria-hidden="true" />
              <div>
                <div className="text-sm">Call 24/7:</div>
                <PhoneLink placement="header" className="font-medium hover:text-yellow-600" />
              </div>
            </div>
            <Link
              className="px-4 py-2 border-2 font-semibold border-yellow-500 rounded-lg bg-yellow-500 hover:bg-yellow-600 transition-colors duration-300 text-lg"
              to="/contact"
            >
              Get a Quote
            </Link>
          </div>

          <button
            className="md:hidden text-2xl focus:outline-none p-2"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden bg-gray-50 rounded-lg shadow-md p-4 mb-3">
            <nav className="flex flex-col space-y-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    isActive ? "text-yellow-600 font-semibold" : "text-gray-700"
                  }
                  onClick={close}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <PhoneLink
                placement="mobile_menu"
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-yellow-500 font-semibold"
              >
                <FaPhoneVolume aria-hidden="true" /> Call {PHONES.primary.display}
              </PhoneLink>
            </div>
          </div>
        )}

        <div className="hidden md:flex justify-between items-center py-3 border-t border-b border-gray-200">
          <nav className="flex space-x-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={({ isActive }) =>
                  isActive
                    ? "text-yellow-600 font-semibold"
                    : "text-gray-700 hover:text-yellow-600"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="font-semibold text-gray-700">24/7 crane service across Mumbai</div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
