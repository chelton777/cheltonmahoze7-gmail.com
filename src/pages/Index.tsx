import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { AppleStyleDock } from "@/components/AppleStyleDock";

import { ParallaxComponent } from "@/components/ui/parallax-scrolling";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <main className="pb-32 relative z-10">
        <Hero />
        <Projects />
        <ParallaxComponent />
        <About />
        <Contact />
      </main>
      <Footer />
      <AppleStyleDock />
    </div>
  );
};

export default Index;
