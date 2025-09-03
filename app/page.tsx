import { GlassHeader } from "@/components/glass-header"
import { Hero } from "@/components/hero"
import { FeatureShowcase } from "@/components/feature-showcase"
import { Price } from "@/components/price"
import { SitePlan } from "@/components/site-plan"
import { Amenities } from "@/components/amenities"
import { Gallery } from "@/components/gallery"
import { LocationSection } from "@/components/location-section"
import { VirtualVisit } from "@/components/virtual-visit"
import { Testimonials } from "@/components/testimonials"
import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import ChatWidget from "@/components/chat-widget"
import LeadPopup from "@/components/lead-popup"
import CallButton from "@/components/call-button"

export default function Page() {
  return (
    <div className="min-h-[100dvh] bg-white text-neutral-900 selection:bg-[#9fd2f9]/40 selection:text-neutral-900 scroll-smooth">
      <GlassHeader />
      <main>
        <Hero />
        <Price />
        <SitePlan />
        <Amenities />
        <Gallery />
        <LocationSection />
        <ContactForm />
        {/* <FeatureShowcase /> */}
      </main>
      <Footer />
      <BackToTop />
      <ChatWidget />
      <CallButton />
      <LeadPopup />
    </div>
  )
}
