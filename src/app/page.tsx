import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { AdditionalEngineering } from "@/components/AdditionalEngineering";
import { EducationAndCertifications } from "@/components/EducationAndCertifications";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionPrimitives";
import { getOptionalAssets } from "@/lib/assets";

export default function HomePage() {
  const { hasPortrait, projectAssets } = getOptionalAssets();

  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1 overflow-x-clip">
          <Hero hasPortrait={hasPortrait} />
          <About />
          <Skills />
          <Experience />
          <FeaturedProjects assets={projectAssets} />
          <AdditionalEngineering />
          <EducationAndCertifications />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionProvider>
  );
}
