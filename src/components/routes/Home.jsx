import Page1 from "../pages/Page1";
import Page2 from "../pages/Page2";
import Page3 from "../pages/Page3";
import Page4 from "../pages/Page4";
import { usePageMeta } from "../../hooks/usePageMeta";

const Home = () => {
  usePageMeta({
    title: "Crane on Hire in Mumbai, 24/7 | SK Crane Services",
    description:
      "Hydra, Farana and mobile cranes on hire across Mumbai, 24/7. Up to 14-tonne capacity, certified operators, since 2011. Call or WhatsApp +91 99675 19974.",
    path: "/",
  });
  return (
    <>
      <Page1 />
      <Page2 />
      <Page3 />
      <Page4 />
    </>
  );
};

export default Home;
