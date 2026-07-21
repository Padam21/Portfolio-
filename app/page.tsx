import { MotionProvider } from "@/animations/MotionProvider";
import { GrainOverlay } from "@/components/background/GrainOverlay";
import { Starfield } from "@/components/background/Starfield";
import { Footer } from "@/components/layout/Footer";
import { NavBar } from "@/components/layout/NavBar";
import { SideRailScroll, SideRailSocial } from "@/components/layout/SideRails";
import { MoonStage } from "@/components/moon/MoonStage";
import { ScrollPager } from "@/components/ScrollPager";
import { AboutSection } from "@/sections/AboutSection";
import { ContactSection } from "@/sections/ContactSection";
import { HomeSection } from "@/sections/HomeSection";
import { WorkSection } from "@/sections/WorkSection";

export default function Page() {
  return (
    <MotionProvider>
      <Starfield />
      <MoonStage />
      <GrainOverlay />
      <NavBar />
      <ScrollPager />
      <SideRailSocial />
      <SideRailScroll />
      <main id="content" className="relative">
        <HomeSection />
        <WorkSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </MotionProvider>
  );
}
