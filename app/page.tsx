import Header from "@/components/Header";
import Hero from "@/components/Hero";
import QuickServices from "@/components/QuickServices";
import TrustStrip from "@/components/TrustStrip";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Routes from "@/components/Routes";
import WhyUs from "@/components/WhyUs";
import Corporate from "@/components/Corporate";
import Fleet from "@/components/Fleet";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <QuickServices />
        <TrustStrip />
        <Services />
        <Process />
        <Routes />
        <About />
        <WhyUs />
        <Corporate />
        <Fleet />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
