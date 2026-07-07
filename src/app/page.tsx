import Navbar from "@/components/layout/Navbar";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import SurgicalServices from "@/components/sections/SurgicalServices";
import VeterinaryMedicine from "@/components/sections/VeterinaryMedicine";
import Training from "@/components/sections/Training";
import Gallery from "@/components/sections/Gallery";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <SurgicalServices />
        <VeterinaryMedicine />
        <Training />
        <Gallery />
        <Blog />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
