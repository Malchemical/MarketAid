import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Why } from "@/components/Why";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { Audit } from "@/components/Audit";
import { Footer } from "@/components/Footer";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Why />
        <Services />
        <Work />
        <Process />
        <Pricing />
        <Faq />
        <Audit />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
