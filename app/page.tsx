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
  title: 'Kumar Parth Balewadi | Luxury Residences in Pune',
  description:
    'Experience luxury living at Kumar Parth in Baner Hills near Pancard Club Road. Premium 3,4 & 5 BHK apartments in Pune West.',
  keywords: [
    'Kumar Parth Baner',
    'flats in Baner',
    'luxury apartments Pune',
    'Baner Hills project',
    'real estate Pune',
    'kumar parth',
    'Parth',
    'Kumar',
    'kumar parth baner',
    'kumar parth pune',
    'kumar parth project',
    'kumar parth brochure',
    'kumar parth floor plans',
    'kumar parth possession date',
    'kumar parth price list',
    'kumar parth amenities',
    'kumar parth 2025',
    'kumar parth baner hills',
    'kumar parth pancard club road',
    'kumar parth baner pune',
    'kumar parth pune west',
    'kumar parth near balewadi high street',
    'kumar parth near university road',
    'kumar parth premium homes baner',
    'kumar parth luxury flats baner',
    'kumar parth project near aundh',
    'kumar parth 2 bhk baner',
    'kumar parth 3 bhk baner',
    'kumar parth 4 bhk baner',
    'kumar parth apartments in baner',
    'kumar parth flats pune',
    'kumar parth luxury apartments',
    'kumar parth residential project',
    'kumar parth price baner',
    'kumar parth launch offer',
    'kumar parth booking details',
    'kumar parth investment pune',
    'kumar parth resale baner',
    'kumar parth rera details',
    'kumar parth under construction project',
    'rohan builders parth baner',
    'rohan builders parth pune',
    'kumar parth project details',
    'kumar parth pune new launch',
    'kumar parth by rohan builders',
    'kumar parth luxury living',
    'kumar parth upcoming project',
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
