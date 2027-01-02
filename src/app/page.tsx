import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/sections/Hero";
import { EditorialStats } from "@/components/sections/EditorialStats";
import { CardCarousel } from "@/components/sections/CardCarousel";
import { Expression } from "@/components/sections/Expression";
import { BentoSpecs } from "@/components/sections/BentoSpecs";
import { Finale } from "@/components/sections/Finale";
import { ScrollAnimations } from "@/components/motion/ScrollAnimations";
import { KernPreloader } from "@/components/motion/KernPreloader";

export default function HomePage() {
  return (
    <KernPreloader>
      <Navbar />
      <main
        id="main-content"
        className="relative flex flex-col w-full"
        style={{
          background: [
            "radial-gradient(ellipse 90% 45% at 50% 8% in oklch, rgba(23, 43, 72, 0.55) 0%, transparent 70%)",
            "radial-gradient(ellipse 85% 40% at 25% 28% in oklch, rgba(36, 70, 83, 0.42) 0%, transparent 72%)",
            "radial-gradient(ellipse 90% 42% at 70% 48% in oklch, rgba(41, 72, 63, 0.36) 0%, transparent 70%)",
            "radial-gradient(ellipse 80% 38% at 45% 74% in oklch, rgba(16, 47, 56, 0.44) 0%, transparent 70%)",
            "linear-gradient(180deg in oklch, #060E12 0%, #071419 35%, #091713 62%, #060E12 100%)",
          ].join(", "),
        }}
      >
        <Hero />
        <EditorialStats />
        <CardCarousel />
        <Expression />
        <BentoSpecs />
        <Finale />
      </main>
      <ScrollAnimations />
    </KernPreloader>
  );
}
