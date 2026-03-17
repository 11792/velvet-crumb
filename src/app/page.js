import CollectionSection from "@/components/CollectionSection";
import EnquireSection from "@/components/EnquireSection";
import FlavorsSection from "@/components/FlavorsSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import PhilosophySection from "@/components/PhilosophySection";
import ProcessSection from "@/components/ProcessSection";
import SiteFooter from "@/components/SiteFooter";
import TestimonialsSection from "@/components/TestimonialsSection";

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 py-3 text-[#D4AF37]">
      <span className="h-[1px] w-16 bg-[#D4AF37]/55" />
      <span>❀</span>
      <span className="h-[1px] w-16 bg-[#D4AF37]/55" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative">
      <div className="grain-overlay" />

      <header className="fixed top-0 z-30 w-full bg-[#FFF8F5]/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <a href="#home" className="script-font text-3xl text-[#4A4A4A]">
            Velvet Crumb
          </a>
          <div className="flex items-center gap-4 text-sm text-[#4A4A4A] md:gap-6">
            <a href="#gallery" className="gold-link">Gallery</a>
            <a href="#enquire" className="gold-link">Enquire</a>
          </div>
        </nav>
      </header>

      <main>
        <HeroSection />
        <Divider />
        <PhilosophySection />
        <Divider />
        <GallerySection />
        <Divider />
        <CollectionSection />
        <Divider />
        <ProcessSection />
        <Divider />
        <FlavorsSection />
        <Divider />
        <TestimonialsSection />
        <Divider />
        <EnquireSection />
      </main>
      <SiteFooter />
    </div>
  );
}
