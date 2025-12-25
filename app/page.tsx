import type { Metadata } from 'next'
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

export const metadata: Metadata = {
  title: 'Rohan Ekam Baner Hills | Luxury Residences in Pune',
  description:
    'Experience luxury living at Rohan Ekam in Baner Hills near Pancard Club Road. Premium 3,4 & 5 BHK apartments in Pune West.',
  keywords: [
    'Rohan Ekam Baner',
    'flats in Baner',
    'luxury apartments Pune',
    'Baner Hills project',
    'real estate Pune',
    'rohan ekam',
    'Ekam',
    'Rohan',
    'rohan ekam baner',
    'rohan ekam pune',
    'rohan ekam project',
    'rohan ekam brochure',
    'rohan ekam floor plans',
    'rohan ekam possession date',
    'rohan ekam price list',
    'rohan ekam amenities',
    'rohan ekam 2025',
    'rohan ekam baner hills',
    'rohan ekam pancard club road',
    'rohan ekam baner pune',
    'rohan ekam pune west',
    'rohan ekam near balewadi high street',
    'rohan ekam near university road',
    'rohan ekam premium homes baner',
    'rohan ekam luxury flats baner',
    'rohan ekam project near aundh',
    'rohan ekam 2 bhk baner',
    'rohan ekam 3 bhk baner',
    'rohan ekam 4 bhk baner',
    'rohan ekam apartments in baner',
    'rohan ekam flats pune',
    'rohan ekam luxury apartments',
    'rohan ekam residential project',
    'rohan ekam price baner',
    'rohan ekam launch offer',
    'rohan ekam booking details',
    'rohan ekam investment pune',
    'rohan ekam resale baner',
    'rohan ekam rera details',
    'rohan ekam under construction project',
    'rohan builders ekam baner',
    'rohan builders ekam pune',
    'rohan ekam project details',
    'rohan ekam pune new launch',
    'rohan ekam by rohan builders',
    'rohan ekam luxury living',
    'rohan ekam upcoming project',
  ],
}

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
