import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Page1 from "./components/pages/Page1";
import Page2 from "./components/pages/Page2";
import Page3 from "./components/pages/Page3";
import Page4 from "./components/pages/Page4";
import Services from "./components/routes/Services";
import AboutUs from "./components/routes/AboutUs";
import Contact from "./components/routes/Contact";
import NotFound from "./components/routes/NotFound";
import ThankYou from "./components/routes/ThankYou";

const Home = () => (
  <>
    <Page1 />
    <Page2 />
    <Page3 />
    <Page4 />
  </>
);

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
