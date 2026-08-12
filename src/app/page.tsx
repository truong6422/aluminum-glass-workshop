import { HeroSection } from "@/components/home/hero-section";
import { KeywordMarquee } from "@/components/home/keyword-marquee";
import { ProductShowcase } from "@/components/home/product-showcase";
import { TrustStats } from "@/components/home/trust-stats";
import { ProjectMarquee } from "@/components/home/project-marquee";
import { ProcessTimeline } from "@/components/home/process-timeline";
import { ContactCta } from "@/components/home/contact-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <KeywordMarquee />
      <ProductShowcase />
      <TrustStats />
      <ProjectMarquee />
      <ProcessTimeline />
      <ContactCta />
    </>
  );
}
