import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { MissionSection } from "@/components/mission-section"
import { LeadershipSection } from "@/components/leadership-section"
import { ContactCtaSection } from "@/components/contact-cta-section"
import { NewsletterSection } from "@/components/newsletter-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <MissionSection />
      <LeadershipSection />
      <ContactCtaSection />
      <NewsletterSection />
    </>
  )
}
