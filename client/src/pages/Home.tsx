import { HeroSection } from "@/components/sections/HeroSection";
import { ImportantNotice } from "@/components/sections/ImportantNotice";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { TeamPreview } from "@/components/sections/TeamPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ImportantNotice />
      <ServicesPreview />
      <TeamPreview />
      <ContactCTA />
    </>
  );
}
