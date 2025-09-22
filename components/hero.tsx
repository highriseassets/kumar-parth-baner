"use client"
import Image from "next/image"
import Link from "next/link"
import { CTAButton } from "@/components/ui/cta-button"
import { Home, Banknote, MapPin, Percent, Calendar, Image as ImageIcon, LucideHeading4 } from 'lucide-react'
import React, { useEffect, useState } from "react"
import { EB_Garamond } from 'next/font/google'

const ebGaramond = EB_Garamond({ subsets: ['latin'] })

export function Hero() {
  const gallery = [
    "/gallery/Ref 1.jpeg",
    // "/gallery/Ref 2.png",
    // "/gallery/Ref 3.jpg",
    // "/gallery/Ref 4.jpg",
    // "/gallery/Ref 5.jpg",

  ]
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % gallery.length)
    }, 4000)
    return () => window.clearInterval(id)
  }, [gallery.length])
  const features = [
    { label: "Premium 3,4 & 5 BHK", icon: Home },
    { label: "Starting At ₹2.70 Cr*", icon: Banknote },
    { label: "Pancard Club Road", icon: MapPin },
    { label: "Get Early Bird Discount Upto 20 L*", icon: Percent },
  ]

  return (
    <section aria-label="ANP Baner Hills Hero" className="relative">
      <div className="relative h-[82vh] min-h-[580px] w-full overflow-hidden">
        {/* Background slideshow */}
        <div className="absolute inset-0">
          {gallery.map((src, i) => (
            <div
              key={src}
              className="absolute inset-0 transition-opacity duration-700 ease-in-out"
              style={{ opacity: i === idx ? 1 : 0 }}
              aria-hidden={i !== idx}
            >
              <Image
                src={src}
                alt="ANP Privado"
                fill
                sizes="100vw"
                priority={i === 0}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Blending overlays for legibility and balance */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Soft top vignette keeps image visible while lifting text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-transparent" />
          {/* Gentle base lift so chips/CTA sit clearly on bright areas */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        </div>

        {/* Foreground: centered, refined glass so background remains prominent */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-4 md:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-xl md:max-w-3xl">
              <div className="rounded-2xl border border-white/10 bg-black/40 px-5 py-6 md:px-8 md:py-9 shadow-sm">
                <h4 className="mt-3 text-center font-normal text-white text-3xl/tight sm:text-4xl/tight md:text-5xl/tight">
                  <span className={`${ebGaramond.className} block bg-gradient-to-r from-[#d1a172] via-[#b66152] to-white bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(255,255,255,0.35)]`}>PRIVACY IN MAKING</span>
                </h4>
                <p className={`text-center text-sm sm:text-base md:text-lg tracking-[0.35em] text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.45)] ${ebGaramond.className}`}>STAY CURIOUS</p>
                {/* CTAs side-by-side, centered (standardized button style) */}
                <div className="mt-6 flex flex-row flex-wrap items-center justify-center gap-3">
                  <CTAButton asChild>
                    <Link
                      href="#contact"
                      onClick={(e) => {
                        try { e.preventDefault() } catch {}
                        try { (window as any).anpLead?.open('Private Tour') } catch {}
                      }}
                    >
                      <Calendar className="h-4 w-4 mr-2 text-[#9fd2f9]" />
                      <span className="bg-gradient-to-r from-white via-[#e6f3ff] to-[#9fd2f9] bg-clip-text text-transparent font-semibold">
                        Private Tour
                      </span>
                    </Link>
                  </CTAButton>
                  <CTAButton asChild>
                    <Link
                      href="#gallery"
                      onClick={(e) => {
                        try { e.preventDefault() } catch {}
                        try { (window as any).anpLead?.open('Gallery') } catch {}
                      }}
                    >
                      <ImageIcon className="h-4 w-4 mr-2 text-[#9fd2f9]" />
                      <span className="bg-gradient-to-r from-white via-[#e6f3ff] to-[#9fd2f9] bg-clip-text text-transparent font-semibold">
                        View Gallery
                      </span>
                    </Link>
                  </CTAButton>
                </div>

                {/* Status badge */}
                <div className="mt-5 text-center">
                  <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20">
                    Pre-Booking EOIs Started
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature row: mobile chips + desktop slim bar */}
        <div className="absolute inset-x-0 bottom-5 md:bottom-8 px-4 md:px-6">
          <div className="mx-auto max-w-7xl">
            {/* Mobile chips */}
            <div
              className="md:hidden overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none]"
              aria-label="Key features"
            >
              <div className="flex gap-3 snap-x snap-mandatory pr-1">
                {features.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="snap-start min-w-[200px] rounded-xl border border-neutral-800 bg-black/60 backdrop-blur-md px-3 py-2 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-white/10 text-white ring-1 ring-neutral-800 flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-[#932e1c]" />
                      </div>
                      <p className="text-xs font-medium text-[#d1a172]">{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop slim bar */}
            <div className="hidden md:block rounded-full border border-neutral-800 bg-black/60 backdrop-blur-sm">
              <ul className="grid grid-cols-4">
                {features.map(({ label, icon: Icon }, i) => (
                  <li key={i} className="px-6 py-3">
                    <div className="flex items-center justify-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-white/10 text-white ring-1 ring-neutral-800 flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-[#932e1c]" />
                      </div>
                      <span className="text-xs font-medium text-[#d1a172] text-center">{label}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
