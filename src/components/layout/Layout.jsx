import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import FloatingContact from "./FloatingContact";
import { trackPageView } from "../../lib/tracking";

// Scroll to the top on page change (leaving #anchor links alone) and send
// one GA4 page_view per route. Child pages set document.title in their own
// effects, which run before this one, so the title is already current.
const RouteEffects = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);
  return null;
};

const Layout = () => (
  <>
    <RouteEffects />
    <Navbar />
    <main>
      <Outlet />
    </main>
    <Footer />
    <FloatingContact />
  </>
);

export default Layout;
