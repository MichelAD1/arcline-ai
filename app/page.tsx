import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollAnimator from "@/components/ScrollAnimator";

export default function Home() {
  return (
    <>
      <ScrollAnimator />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <div className="section-divider max-w-5xl mx-auto" />
        <Services />
        <div className="section-divider max-w-5xl mx-auto" />
        <Work />
        <Stats />
        <div className="section-divider max-w-5xl mx-auto" />
        <Process />
        <div className="section-divider max-w-5xl mx-auto" />
        <WhyUs />
        <div className="section-divider max-w-5xl mx-auto" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
