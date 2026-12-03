import { Hero } from "@/components/home/hero";
import { Clinics, Marquee, Mission, Network, Steps, TeamPreview, Values, Vision } from "@/components/home/sections";
import { LeadCTA } from "@/components/lead-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Clinics />
      <Mission />
      <Values />
      <TeamPreview />
      <Vision />
      <Steps />
      <LeadCTA />
      <Network />
    </>
  );
}
