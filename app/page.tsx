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
  title: 'ANP Privado Baner Hills | Luxury Residences in Pune',
  description:
    'Experience luxury living at ANP Privado in Baner Hills near Pancard Club Road. Premium 3,4 & 5 BHK apartments in Pune West.',
  keywords: [
    'ANP Privado Baner',
    'flats in Baner',
    'luxury apartments Pune',
    'Baner Hills project',
    'real estate Pune',
    'anp privado',
    'Privado',
    'Anp',
    'anp privado baner',
    'anp privado pune',
    'anp privado project',
    'anp privado brochure',
    'anp privado floor plans',
    'anp privado possession date',
    'anp privado price list',
    'anp privado amenities',
    'anp privado 2025',
    'anp privado baner hills',
    'anp privado pancard club road',
    'anp privado baner pune',
    'anp privado pune west',
    'anp privado near balewadi high street',
    'anp privado near university road',
    'anp privado premium homes baner',
    'anp privado luxury flats baner',
    'anp privado project near aundh',
    'anp privado 2 bhk baner',
    'anp privado 3 bhk baner',
    'anp privado 4 bhk baner',
    'anp privado apartments in baner',
    'anp privado flats pune',
    'anp privado luxury apartments',
    'anp privado residential project',
    'anp privado price baner',
    'anp privado launch offer',
    'anp privado booking details',
    'anp privado investment pune',
    'anp privado resale baner',
    'anp privado rera details',
    'anp privado under construction project',
    'anp corp privado baner',
    'anp builders privado pune',
    'anp privado project details',
    'anp privado pune new launch',
    'anp privado by anp corp',
    'anp privado luxury living',
    'anp privado upcoming project',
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
