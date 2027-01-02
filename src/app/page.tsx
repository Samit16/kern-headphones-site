import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/sections/Hero";
import { EditorialStats } from "@/components/sections/EditorialStats";
import { ConnectControls } from "@/components/sections/ConnectControls";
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
        className="kern-site-atmosphere relative flex w-full flex-col"
      >
        <Hero />
        <EditorialStats />
        <ConnectControls />
        <Expression />
        <BentoSpecs />
        <Finale />
      </main>
      <ScrollAnimations />
    </KernPreloader>
  );
}
