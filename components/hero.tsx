"use client"
import Image from "next/image"
import Link from "next/link"
import { CTAButton } from "@/components/ui/cta-button"
import { Home, Banknote, MapPin, Percent, Calendar, Image as ImageIcon } from 'lucide-react'
import React, { useEffect, useState } from "react"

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
                alt="ANP Baner Hills visual"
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
          <div className="absolute inset-0 bg-gradient-to-t from-white/55 via-white/40 to-transparent" />
          {/* Gentle base lift so chips/CTA sit clearly on bright areas */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white/65 via-white/30 to-transparent" />
        </div>

        {/* Foreground: centered, refined glass so background remains prominent */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-4 md:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-xl md:max-w-3xl">
              <div className="rounded-2xl border border-white/30 bg-white/15 px-5 py-6 md:px-8 md:py-9 shadow-sm">
                <p className="text-center text-xs tracking-[0.35em] text-neutral-700">ANP Baner Hills</p>
                <h1 className="mt-3 text-center font-semibold text-neutral-900 text-4xl/tight sm:text-5xl/tight md:text-6xl/tight">
                  {/* <span className="block">PRIV YOU SOON</span> */}
              
                </h1>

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
                  <span className="inline-flex items-center rounded-full bg-[#eaf4fb] px-3 py-1 text-xs font-medium text-[#2e76a8] ring-1 ring-[#cfe4f5]">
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
                    className="snap-start min-w-[200px] rounded-xl border border-[#cfe4f5] bg-white/70 backdrop-blur-md px-3 py-2 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-[#eaf4fb] text-[#3a8ac2] ring-1 ring-[#cfe4f5] flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <p className="text-xs font-medium text-neutral-800">{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop slim bar */}
            <div className="hidden md:block rounded-full border border-[#cfe4f5] bg-white/60 backdrop-blur-sm">
              <ul className="grid grid-cols-4">
                {features.map(({ label, icon: Icon }, i) => (
                  <li key={i} className="px-6 py-3">
                    <div className="flex items-center justify-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-[#eaf4fb] text-[#3a8ac2] ring-1 ring-[#cfe4f5] flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-xs font-medium text-neutral-800 text-center">{label}</span>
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
