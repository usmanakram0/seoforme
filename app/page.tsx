import { GrowthEngine } from "@/components/growth-engine";
import { ProofBlock } from "@/components/proof-block";
import { SoftwareSuite } from "@/components/software-suite";
import { AnswerDemo } from "@/components/answer-demo";
import { AutomationSteps } from "@/components/automation-steps";
import { Pricing } from "@/components/pricing";
import { ServiceAreas } from "@/components/service-areas";
import { Faq } from "@/components/faq";
import { DemoBooking } from "@/components/demo-booking";
import { Industries } from "@/components/industries";
import { GrowthWalkthrough } from "@/components/growth-walkthrough";
import { Hero } from "@/components/hero";
import { HomeVideo } from "@/components/home-video";
import { PlatformMarquee } from "@/components/platform-marquee";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <HomeVideo />
        <PlatformMarquee />
        <GrowthEngine />
        <ProofBlock />
        <SoftwareSuite />
        <GrowthWalkthrough />
        <AnswerDemo />
        <Industries />
        <AutomationSteps />
        <Pricing />
        <ServiceAreas />
        <Faq />
        <DemoBooking />
      </main>
      <SiteFooter />
    </>
  );
}
