"use client"
import Link from "next/link"
import { MapPin, Navigation, Train, Building2, Route, GraduationCap, PartyPopper, ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"
import { SectionHeading } from "./section-heading"
import { CTAButton } from "@/components/ui/cta-button"

export function LocationSection() {
  const nearby = [
    { icon: Train, label: "Metro Station", time: "5 min" },
    { icon: Building2, label: "IT Hub", time: "9 min" },
    { icon: MapPin, label: "City Center", time: "12 min" },
    { icon: Navigation, label: "Expressway", time: "7 min" },
  ]

  const sections = [
    {
      title: "Strategic Connectivity",
      icon: Route,
      items: [
        { label: "Baner Road", time: "10 mins" },
        { label: "Pune Airport", time: "45 mins" },
        { label: "Mumbai-Bangalore Highway", time: "5 mins" },
      ],
    },
    {
      title: "IT Hubs",
      icon: Building2,
      items: [
        { label: "Hinjawadi IT Park", time: "20 mins" },
        { label: "Baner IT Hub", time: "10 mins" },
        { label: "EON IT Park Kharadi", time: "35 mins" },
      ],
    },
    {
      title: "Schools & Institutes",
      icon: GraduationCap,
      items: [
        { label: "Indira National School", time: "15 mins*" },
        { label: "Orchids The International School", time: "10 mins" },
        { label: "Symbiosis International University", time: "25 mins" },
      ],
    },
    {
      title: "Leisure & Entertainment",
      icon: PartyPopper,
      items: [
        { label: "Balewadi High Street", time: "10 mins*" },
        { label: "Westend Mall", time: "15 mins*" },
        { label: "Pancard Clubs", time: "5 mins*" },
      ],
    },
  ] as const

  const [showAll, setShowAll] = useState(false)

  return (
    <section id="location" aria-label="Location" className="py-16 md:py-24 bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center">
        <SectionHeading
          title="Location"
          subtitle="Prime connectivity with essentials minutes away."
          inverted
          titleGradient
        />
        </div>
        {/* Map first on mobile, compact height; side-by-side on desktop */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-5 md:gap-8 place-items-center">
          <div className="md:col-span-3 order-1 md:order-none w-full">
            <div className="relative mx-auto w-full aspect-[4/3] md:aspect-[16/10] max-h-72 md:max-h-none overflow-hidden rounded-md border border-neutral-800 bg-black/60">
              <iframe
                title="ANP Privado Location Map"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d121038.04077916592!2d73.781118!3d18.554247!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bfde0cadd94f%3A0xed9735aa8a38a161!2sANP%20Baner%20Hills!5e0!3m2!1sen!2sus!4v1754856958503!5m2!1sen!2sus"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
              {/* Compact top bar with Directions CTA on mobile */}
              <div className="absolute inset-x-0 top-0 p-2">
                <div className="flex items-center justify-between rounded-md bg-black/60 backdrop-blur-sm border border-neutral-800 px-2.5 py-1.5">
                  <span className="text-xs text-white">Pancard Club Road, Baner</span>
                  <CTAButton asChild className="h-8 px-3 py-0 text-sm">
                    <Link href="https://maps.google.com" target="_blank" aria-label="Get directions to ANP Privado">
                      <Navigation className="h-3.5 w-3.5 mr-1 text-[#9fd2f9]" />
                      <span className="bg-gradient-to-r from-white via-[#e6f3ff] to-[#9fd2f9] bg-clip-text text-transparent">Directions</span>
                    </Link>
                  </CTAButton>
                </div>
              </div>
            </div>
            {/* Structured lists below the map on mobile with Show more */}
            <div className="mt-6 space-y-5 md:hidden w-full max-w-lg mx-auto">
              {(showAll ? sections : sections.slice(0, 1)).map((group) => (
                <div key={group.title} className="rounded-md border border-neutral-800 bg-black/60 p-3">
                  <div className="flex items-center justify-center gap-2">
                    {group.icon && <group.icon className="h-4 w-4 text-white/80" />}
                    <h4 className="text-sm font-semibold text-white">{group.title}</h4>
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {group.items.map((it) => (
                      <li key={it.label} className="flex items-center justify-between text-xs text-white/90">
                        <span>{it.label}</span>
                        <span className="text-white/60">{it.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {showAll ? (
                <div className="flex justify-center">
                  <CTAButton className="h-9 px-4 text-sm" onClick={() => setShowAll(false)}>
                    <ChevronUp className="h-4 w-4 mr-1" />
                    Show less
                  </CTAButton>
                </div>
              ) : (
                <div className="flex justify-center">
                  <CTAButton className="h-9 px-4 text-sm" onClick={() => setShowAll(true)}>
                    <ChevronDown className="h-4 w-4 mr-1" />
                    Show more
                  </CTAButton>
                </div>
              )}
            </div>
          </div>
          {/* Structured lists to the right of map on desktop */}
          <div className="hidden md:block md:col-span-2 w-full">
            <div className="mx-auto md:mx-0 md:sticky md:top-28">
              <div className="space-y-4">
                {sections.map((group) => (
                  <div key={group.title} className="rounded-md border border-neutral-800 bg-black/60 p-4">
                    <div className="flex items-center gap-2">
                      {group.icon && <group.icon className="h-4 w-4 text-white/80" />}
                      <h4 className="text-sm font-semibold text-white">{group.title}</h4>
                    </div>
                    <ul className="mt-2 space-y-2">
                      {group.items.map((it) => (
                        <li key={it.label} className="flex items-center justify-between text-sm text-white/90">
                          <span>{it.label}</span>
                          <span className="text-white/60">{it.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
