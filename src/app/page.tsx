import ParticleBackground from "@/components/layout/ParticleBackground";
import LoadingScreen from "@/components/layout/LoadingScreen";
import CustomCursor from "@/components/layout/CustomCursor";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import CommandPalette from "@/components/layout/CommandPalette";
import EasterEgg from "@/components/layout/EasterEgg";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";
import DeveloperTerminal from "@/components/sections/DeveloperTerminal";

import SectionReveal from "@/components/ui/SectionReveal";

export default function Home() {
  return (
    <>
      {/* Global background and visual effects */}
      <ParticleBackground />
      <ScrollProgress />
      <CustomCursor />

      {/* Global interactive components */}
      <LoadingScreen />
      <CommandPalette />
      <EasterEgg />

      {/* Navigation */}
      <Navbar />

      {/* Main portfolio sections */}
      <main className="relative z-[1]">
        <SectionReveal>
          <Hero />
        </SectionReveal>

        <SectionReveal delay={0.05}>
          <About />
        </SectionReveal>

        <SectionReveal delay={0.05}>
          <Skills />
        </SectionReveal>

        {/* TechStackMarquee intentionally disabled */}

        <SectionReveal delay={0.05}>
          <Projects />
        </SectionReveal>

        <SectionReveal delay={0.05}>
          <Experience />
        </SectionReveal>

        <SectionReveal delay={0.05}>
          <Resume />
        </SectionReveal>

        <SectionReveal>
          <DeveloperTerminal />
        </SectionReveal>

        <SectionReveal delay={0.05}>
          <Contact />
        </SectionReveal>
      </main>

      {/* Footer and scroll navigation */}
      <Footer />
      <BackToTop />
    </>
  );
}
