import { HeroSection } from "@/components/hero-section"
import { SocialProofSection } from "@/components/social-proof-section"
import { WhatYoureJoiningSection } from "@/components/what-youre-joining-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { WhoThisIsForSection } from "@/components/who-this-is-for-section"
import { AuthoritySection } from "@/components/authority-section"
import { FinalCtaSection } from "@/components/final-cta-section"

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <HeroSection />
      <SocialProofSection />
      <WhatYoureJoiningSection />
      <HowItWorksSection />
      <WhoThisIsForSection />
      <AuthoritySection />
      <FinalCtaSection />
    </main>
  )
}
