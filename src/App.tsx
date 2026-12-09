import { Atmosphere } from "./components/motion/Atmosphere";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { ReelsSection } from "./components/sections/ReelsSection";
import { BuildsSection } from "./components/sections/BuildsSection";
import { ToolkitSection } from "./components/sections/ToolkitSection";
import { AboutSection } from "./components/sections/AboutSection";
import { ContactSection } from "./components/sections/ContactSection";

export default function App() {
  return (
    <div className="relative min-h-svh">
      <Atmosphere />

      <a
        href="#main"
        className="sr-only z-[110] rounded-md bg-crimson px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="relative z-10">
        <Hero />
        <ReelsSection />
        <BuildsSection />
        <ToolkitSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
