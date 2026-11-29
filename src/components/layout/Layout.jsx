import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import FloatingContact from "./FloatingContact";
import { keepAdClickIdsInUrl, trackPageView } from "../../lib/tracking";

// Scroll to the top on page change, but leave #anchor links alone.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

// One GA4 page_view per route. Rendered AFTER <Outlet/>: sibling effects run
// in tree order, so the page's usePageMeta has already set document.title
// (and any page-level navigate, e.g. on /thank-you, has already happened).
const PageViewTracker = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    keepAdClickIdsInUrl();
    trackPageView(pathname);
  }, [pathname]);
  return null;
};

const Layout = () => (
  <>
    <ScrollToTop />
    <Navbar />
    <main>
      <Outlet />
    </main>
    <PageViewTracker />
    <Footer />
    <FloatingContact />
  </>
);

export default Layout;
