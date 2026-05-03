import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Identity from "@/components/sections/Identity";
import WhyOfficia from "@/components/sections/WhyOfficia";
import Platform from "@/components/sections/Platform";
import AIVoice from "@/components/sections/AIVoice";
import Portals from "@/components/sections/Portals";
import SoftwareFeatures from "@/components/sections/SoftwareFeatures";
import Offices from "@/components/sections/Offices";
import CommonAreas from "@/components/sections/CommonAreas";
import Services from "@/components/sections/Services";
import Security from "@/components/sections/Security";
import Sponsors from "@/components/sections/Sponsors";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import WhatsAppWidget from "@/components/ui/WhatsAppWidget";

export default function Landing() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Identity />
        <WhyOfficia />
        <Platform />
        <AIVoice />
        <Portals />
        <SoftwareFeatures />
        <Offices />
        <CommonAreas />
        <Services />
        <Security />
        <Sponsors />
        <Contact />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
