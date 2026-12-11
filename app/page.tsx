import { ActionModalProvider } from "@/components/ActionModal";
import { ScrollMotion } from "@/components/ScrollMotion";
import { AboutSection } from "@/components/sections/AboutSection";
import { CommitteeSection } from "@/components/sections/CommitteeSection";
import { FestivalSection } from "@/components/sections/FestivalSection";
import { GetInvolvedFooter } from "@/components/sections/GetInvolvedFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { HistorySection } from "@/components/sections/HistorySection";
import { Navbar } from "@/components/sections/Navbar";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection";

export default function Home() {
  return (
    <ActionModalProvider>
      <div id="top" />
      <Navbar />
      <main className="mx-auto max-w-[1240px] border-x border-subtle bg-white/35">
        <HeroSection />
        <AboutSection />
        <HistorySection />
        <VisionMissionSection />
        <CommitteeSection />
        <FestivalSection />
      </main>
      <GetInvolvedFooter />
      <ScrollMotion />
    </ActionModalProvider>
  );
}
