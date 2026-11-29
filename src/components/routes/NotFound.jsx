import { Link } from "react-router-dom";
import { PhoneLink } from "../layout/ContactLinks";
import { PHONES } from "../../config/business";
import { usePageMeta } from "../../hooks/usePageMeta";

const NotFound = () => {
  usePageMeta({ title: "Page Not Found | SK Crane Services", noindex: true });
  return (
  <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-20 bg-gray-50">
    <p className="text-yellow-600 font-semibold tracking-wide">404</p>
    <h1 className="mt-2 text-3xl md:text-4xl font-bold text-[#1b273a]">Page not found</h1>
    <p className="mt-4 text-gray-700 max-w-md">
      The page you were looking for doesn&apos;t exist. Need a crane now? Call us or go back to the homepage.
    </p>
    <div className="mt-8 flex flex-col sm:flex-row gap-4">
      <Link
        to="/"
        className="bg-yellow-500 hover:bg-yellow-600 text-[#1b273a] font-semibold py-3 px-6 rounded-lg transition-colors"
      >
        Go to homepage
      </Link>
      <PhoneLink
        placement="not_found"
        className="border-2 border-[#1b273a] text-[#1b273a] font-semibold py-3 px-6 rounded-lg hover:bg-[#1b273a] hover:text-white transition-colors"
      >
        Call {PHONES.primary.display}
      </PhoneLink>
    </div>
  </section>
  );
};

export default NotFound;
