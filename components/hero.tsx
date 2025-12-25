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
    "/gallery/Copy of Cam022.jpg",
    "/gallery/Copy of Cam023.jpg",
    "/gallery/Copy of Family Zone_25m Lap Pool.jpg",
    "/gallery/Copy of Family Zone_Cam007.jpg",
    "/gallery/Copy of cam_013.jpg",
    "/gallery/Copy of cam_018.jpg",
    "/gallery/Copy of cam_02.jpg",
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
    <section aria-label="Rohan Ekam Baner Hills Hero" className="relative">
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
                alt="Rohan Ekam"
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
          <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-blue-50/50 to-transparent" />
          {/* Gentle base lift so chips/CTA sit clearly on bright areas */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white/80 via-blue-50/60 to-transparent" />
        </div>

        {/* Foreground: centered, refined glass so background remains prominent */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-4 md:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-xl md:max-w-3xl">
              <div className="rounded-2xl border border-blue-100/60 bg-gradient-to-br from-white/20 via-blue-50/20 to-white/20 px-5 py-6 md:px-8 md:py-9 shadow-xl shadow-blue-100/40">
                <h4 className="mt-3 text-center font-normal text-3xl/tight sm:text-4xl/tight md:text-5xl/tight">
                  <span className={`${ebGaramond.className} block text-black`}>Excellence Meets Comfort !</span>
                </h4>
                <p className={`text-center text-sm sm:text-base md:text-lg tracking-[0.35em] text-black ${ebGaramond.className}`}>ROHAN EKAM</p>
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
                      <Calendar className="h-4 w-4 mr-2 text-sky-400" />
                      <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-blue-300 bg-clip-text text-transparent font-semibold">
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
                      <ImageIcon className="h-4 w-4 mr-2 text-sky-400" />
                      <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-blue-300 bg-clip-text text-transparent font-semibold">
                        View Gallery
                      </span>
                    </Link>
                  </CTAButton>
                </div>

                {/* Status badge */}
                <div className="mt-5 text-center">
                  <span className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-50 to-sky-50 px-3 py-1 text-xs font-medium text-blue-600 ring-1 ring-blue-100 shadow-sm">
                    Bookings Open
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
                    className="snap-start min-w-[200px] rounded-xl border border-green-200 bg-gradient-to-br from-green-50 to-emerald-100/50 backdrop-blur-md px-3 py-2 shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 ring-1 ring-green-200 flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-green-600" />
                      </div>
                      <p className="text-xs font-medium text-green-700">{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop slim bar */}
            <div className="hidden md:block rounded-full border border-green-200 bg-gradient-to-r from-green-50 via-emerald-50/30 to-green-50 backdrop-blur-sm shadow-lg">
              <ul className="grid grid-cols-4">
                {features.map(({ label, icon: Icon }, i) => (
                  <li key={i} className="px-6 py-3">
                    <div className="flex items-center justify-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 ring-1 ring-green-200 flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="text-xs font-medium text-green-700 text-center">{label}</span>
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
