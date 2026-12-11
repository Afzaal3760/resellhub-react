import { useState } from "react";
import Header from "./components/Header";
import Loader from "./components/Loader";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Benefits from "./components/Benefits";
import Marketplace from "./components/Marketplace";
import HowItWorks from "./components/HowItWorks";
import BuiltFor from "./components/BuiltFor";
import Calculator from "./components/Calculator";
import WhyChoose from "./components/WhyChoose";
import Supplier from "./components/Supplier";
import Features from "./components/Features";
import Payments from "./components/Payments";
import MobileApp from "./components/MobileApp";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import useReveal from "./hooks/useReveal";

export default function App() {
  useReveal();
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      <Header />
      <main>
        <Hero />
        <Stats />
        <Marketplace />
        <Benefits />
        <HowItWorks />
        <BuiltFor />
        <Calculator />
        <WhyChoose />
        <Supplier />
        <Features />
        <Payments />
        <MobileApp />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
