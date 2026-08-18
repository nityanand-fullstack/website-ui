import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustedTeams from "@/components/sections/TrustedTeams";
import WhyNexaFlow from "@/components/sections/WhyNexaFlow";
import Platform from "@/components/sections/Platform";
import CustomerStory from "@/components/sections/CustomerStory";
import CTA from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedTeams />
        <WhyNexaFlow />
        <Platform />
        <CustomerStory />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
