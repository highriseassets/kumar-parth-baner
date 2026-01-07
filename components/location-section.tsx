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
        { label: "Pune-Mumbai Expressway", time: "15 Mins*" },
        { label: "Pune Railway Station", time: "30 Mins*" },
        { label: "Pune International Airport", time: "35 Mins*" },
        { label: "Shivajinagar Bus Stand", time: "25 Mins*" },
      ],
    },
    {
      title: "Leisure & Entertainment",
      icon: PartyPopper,
      items: [
        { label: "Balewadi High Street", time: "10 Mins*" },
        { label: "Westend Mall", time: "15 Mins*" },
        { label: "Pashan Lake", time: "20 Mins*" },
        { label: "E-Square Multiplex", time: "20 Mins*" },
      ],
    },
    {
      title: "Schools & Institutes",
      icon: GraduationCap,
      items: [
        { label: "The Orchid School", time: "5 Mins*" },
        { label: "VIBGYOR High School", time: "10 Mins*" },
        { label: "MITCON Institute of Management", time: "10 Mins*" },
        { label: "Symbiosis International University", time: "20 Mins*" },
      ],
    },
    {
      title: "IT Hubs",
      icon: Building2,
      items: [
        { label: "Hinjawadi IT Park", time: "20 Mins*" },
        { label: "Rajiv Gandhi Infotech Park", time: "20 Mins*" },
        { label: "Baner Business Bay", time: "5 Mins*" },
        { label: "Nanospace IT Park", time: "10 Mins*" },
      ],
    },
  ] as const

  const [showAll, setShowAll] = useState(false)

  return (
    <section id="location" aria-label="Location" className="py-16 md:py-24 bg-gradient-to-b from-white via-orange-50/30 to-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center">
        <SectionHeading
          title="Location"
          subtitle="Prime connectivity with essentials minutes away."
          titleGradient
        />
        </div>
        {/* Map first on mobile, compact height; side-by-side on desktop */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-5 md:gap-8 place-items-center">
          <div className="md:col-span-3 order-1 md:order-none w-full">
            <div className="relative mx-auto w-full aspect-[4/3] md:aspect-[16/10] max-h-72 md:max-h-none overflow-hidden rounded-md border border-orange-100 bg-white shadow-md">
              <iframe
                title="Kumar Parth Towers Location Map"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d121026.86238521583!2d73.732393!3d18.5700056!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bfe9172c216d%3A0xd9b43426a82a33f1!2sKumar%20Parth%20Towers!5e0!3m2!1sen!2sin!4v1767781189567!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
              {/* Compact top bar with Directions CTA on mobile */}
              <div className="absolute inset-x-0 top-0 p-2">
                <div className="flex items-center justify-between rounded-md bg-white/95 backdrop-blur-sm border border-orange-100 px-2.5 py-1.5 shadow-md">
                  <span className="text-xs text-neutral-700">Kumar Parth Towers Baner, Pune</span>
                  <CTAButton asChild className="h-8 px-3 py-0 text-sm">
                    <Link href="https://maps.app.goo.gl/tBmHtPCRktjDqSmL6" target="_blank" aria-label="Get directions to Kumar Parth Towers">
                      <Navigation className="h-3.5 w-3.5 mr-1 text-amber-300" />
                      <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-300 bg-clip-text text-transparent">Directions</span>
                    </Link>
                  </CTAButton>
                </div>
              </div>
            </div>
            {/* Structured lists below the map on mobile with Show more */}
            <div className="mt-6 space-y-5 md:hidden w-full max-w-lg mx-auto">
              {(showAll ? sections : sections.slice(0, 1)).map((group) => (
                <div key={group.title} className="rounded-md border border-orange-100 bg-gradient-to-br from-white to-orange-50/30 p-3 shadow-md">
                  <div className="flex items-center justify-center gap-2">
                    {group.icon && <group.icon className="h-4 w-4 text-orange-500" />}
                    <h4 className="text-sm font-semibold text-neutral-900">{group.title}</h4>
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {group.items.map((it) => (
                      <li key={it.label} className="flex items-center justify-between text-xs text-neutral-700">
                        <span>{it.label}</span>
                        <span className="text-neutral-500">{it.time}</span>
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
                  <div key={group.title} className="rounded-md border border-orange-100 bg-gradient-to-br from-white to-orange-50/30 p-4 shadow-md">
                    <div className="flex items-center gap-2">
                      {group.icon && <group.icon className="h-4 w-4 text-orange-500" />}
                      <h4 className="text-sm font-semibold text-neutral-900">{group.title}</h4>
                    </div>
                    <ul className="mt-2 space-y-2">
                      {group.items.map((it) => (
                        <li key={it.label} className="flex items-center justify-between text-sm text-neutral-700">
                          <span>{it.label}</span>
                          <span className="text-neutral-500">{it.time}</span>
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
