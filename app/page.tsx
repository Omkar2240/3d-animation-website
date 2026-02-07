import Navbar from "@/components/Navbar";
import ScrollFrameHero from "@/components/ScrollFrameHero";
import About from "@/components/Sections/About";
import CaseStudies from "@/components/Sections/CaseStudies";
import Contact from "@/components/Sections/Contact";
import Process from "@/components/Sections/Process";
import Services from "@/components/Sections/Services";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-[#00f7ff] selection:text-black">
      <Navbar />

      {/* Hero Section containing the big Scroll Canvas */}
      <ScrollFrameHero />

      {/* Content Sections that appear AFTER the hero is fully scrolled */}
      <div className="relative z-10 bg-black">
        <Services />
        <CaseStudies />
        <Process />
        <About />
        <Contact />
      </div>
    </main>
  );
}
