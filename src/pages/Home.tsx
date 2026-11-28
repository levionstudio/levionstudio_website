import Hero from "@/components/home/Hero";
import Clients from "@/components/home/Clients";
import Services from "@/components/home/Services";
import Work from "@/components/home/Work";
import Products from "@/components/home/Products";
import About from "@/components/home/About";
import Approach from "@/components/home/Approach";
import Testimonials from "@/components/home/Testimonials";
import Capabilities from "@/components/home/Capabilities";
import Process from "@/components/home/Process";
import FAQ from "@/components/home/FAQ";
import CtaBand from "@/components/CtaBand";
import { usePageTitle } from "@/hooks/use-page-title";

/**
 * Order is deliberate: the first screens answer "what do you do?" (hero, services) and
 * "can I trust you?" (client logos, real work) before anything else.
 */
const Home = () => {
  usePageTitle();
  return (
    <>
      <Hero />
      <Clients />
      <Services />
      <Work />
      <Products />
      <About />
      <Approach />
      <Testimonials />
      <Capabilities />
      <Process />
      <FAQ />
      <CtaBand />
    </>
  );
};

export default Home;
