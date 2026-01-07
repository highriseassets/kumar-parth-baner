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
    "/gallery/1.jpeg",
    "/gallery/2.jpeg",
    "/gallery/3.jpeg",
    "/gallery/4.jpeg",
    "/gallery/5.jpeg",
    "/gallery/6.jpeg",
    "/gallery/7.jpeg",
  ]
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % gallery.length)
    }, 4000)
    return () => window.clearInterval(id)
  }, [gallery.length])
  const features = [
    { label: "Premium 2, 3, 4 BHK & Duplex", icon: Home },
    { label: "Starting At ₹1.05 Cr*", icon: Banknote },
    { label: "Baner, Mohan Nagar", icon: MapPin },
    { label: "Possession Starting Dec 2026", icon: Calendar },
  ]

  return (
    <section aria-label="Kumar Parth Baner Hills Hero" className="relative">
      {/* Mobile: Split layout - Image top 50%, Card bottom 50% */}
      <div className="md:hidden flex flex-col h-screen">
        {/* Top 50% - Image */}
        <div className="relative h-1/2 w-full overflow-hidden">
          {gallery.map((src, i) => (
            <div
              key={src}
              className="absolute inset-0 transition-opacity duration-700 ease-in-out"
              style={{ opacity: i === idx ? 1 : 0 }}
              aria-hidden={i !== idx}
            >
              <Image
                src={src}
                alt="Kumar Parth"
                fill
                sizes="100vw"
                priority={i === 0}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Bottom 50% - Card (horizontal scrollable) */}
        <div className="h-1/2 bg-white overflow-x-auto overflow-y-auto">
          <div className="flex items-center px-3 py-3">
            <div className="min-w-full">
              <div className="rounded-2xl bg-white shadow-2xl overflow-hidden border border-neutral-200">
                {/* Top banner */}
                <div className="bg-gradient-to-r from-orange-500 via-orange-400 to-amber-400 px-3 py-1.5 text-center">
                  <p className="text-white text-xs font-semibold">
                    Booking Open: Limited Time Only
                  </p>
                </div>

                {/* Main content */}
                <div className="px-2.5 py-2">
                  {/* Project name */}
                  <h1 className="text-xl font-bold text-center text-neutral-900 mb-0.5">
                    Kumar Parth Towers
                  </h1>

                  {/* Location */}
                  <p className="text-center text-[10px] text-neutral-700 mb-1.5">
                    At Baner, Pune By Kumar World
                  </p>

                  {/* Google rating */}
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <div className="flex items-center gap-0.5 bg-white px-1.5 py-0.5 rounded-lg shadow-sm border border-neutral-200">
                      <span className="text-sm">G</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-amber-400 text-xs">
                            {i < 4 ? '★' : '☆'}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-bold text-neutral-900 ml-0.5">4.7</span>
                      <span className="text-[10px] text-neutral-600 ml-0.5">Stars 64 Reviews</span>
                    </div>
                  </div>

                  {/* Project details box */}
                  <div className="bg-neutral-100 rounded-lg px-2 py-1.5 mb-2">
                    <div className="flex items-center justify-between text-center">
                      <div className="flex-1">
                        <p className="text-[10px] text-neutral-600 mb-0.5">Towers</p>
                        <p className="text-xs font-bold text-neutral-900">C1, C2 ,C3 </p>
                      </div>
                      <div className="w-px h-8 bg-neutral-300"></div>
                      <div className="flex-1">
                        <p className="text-[10px] text-neutral-600 mb-0.5">Configurations</p>
                        <p className="text-xs font-bold text-neutral-900">2,3 & 4 BHK</p>
                      </div>
                      <div className="w-px h-8 bg-neutral-300"></div>
                      <div className="flex-1">
                        <p className="text-[10px] text-neutral-600 mb-0.5">Possession</p>
                        <p className="text-[9px] font-bold text-neutral-900 leading-tight">
                          C1 DEC 2027<br />
                          C2 MAR 2028<br />
                          C3 MAY 2030
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Dashed border offers box */}
                  <div className="rounded-lg border-2 border-dashed border-neutral-800 bg-gradient-to-br from-neutral-800 via-neutral-700 to-neutral-800 px-2 py-2 mb-2">
                    <div className="flex items-center justify-between text-center gap-1">
                      <p className="text-[10px] font-semibold text-white flex-1">
                        Spot Booking Offers
                      </p>
                      <div className="w-px h-6 bg-white/30"></div>
                      <p className="text-[10px] font-semibold text-white flex-1">
                        Early Buy Discounts
                      </p>
                      <div className="w-px h-6 bg-white/30"></div>
                      <p className="text-[10px] font-semibold text-white flex-1">
                        Flexible Payment Plans
                      </p>
                    </div>
                  </div>

                  {/* Pricing info */}
                  <div className="text-center mb-2">
                    <p className="text-[10px] text-neutral-700 mb-0.5">
                      Luxurious <span className="font-bold">2, 3, 4 BHK & Duplex</span> Starts At
                    </p>
                    <p className="text-lg font-bold text-neutral-900">
                      ₹ 1.05 Cr <span className="text-xs font-normal text-neutral-600">Onwards</span>
                    </p>
                  </div>

                  {/* Download Brochure button */}
                  <div className="flex justify-center">
                    <Link
                      href="#contact"
                      onClick={(e) => {
                        try { e.preventDefault() } catch {}
                        try { (window as any).anpLead?.open('Download Brochure') } catch {}
                      }}
                      className="bg-gradient-to-r from-orange-500 via-orange-400 to-amber-400 hover:from-orange-600 hover:via-orange-500 hover:to-amber-500 text-white font-semibold text-xs px-4 py-1.5 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl"
                    >
                      Download Brochure
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Desktop: Original layout with card over image */}
      <div className="hidden md:block relative h-[82vh] min-h-[580px] w-full overflow-hidden">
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
                alt="Kumar Parth"
                fill
                sizes="100vw"
                priority={i === 0}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Foreground: left-aligned card with all project details */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-4 md:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-[280px] md:max-w-sm">
              <div className="rounded-3xl bg-white shadow-2xl overflow-hidden">
                {/* Top banner */}
                <div className="bg-gradient-to-r from-orange-500 via-orange-400 to-amber-400 px-4 py-2 text-center">
                  <p className="text-white text-sm md:text-base font-semibold">
                    Booking Open: Limited Time Only
                  </p>
                </div>

                {/* Main content */}
                <div className="px-3 py-2 md:px-4 md:py-3">
                  {/* Project name */}
                  <h1 className="text-2xl md:text-3xl font-bold text-center text-neutral-900 mb-1">
                    Kumar Parth Towers
                  </h1>

                  {/* Location */}
                  <p className="text-center text-xs md:text-sm text-neutral-700 mb-2">
                    At Baner, Pune By Kumar World
                  </p>

                  {/* Google rating */}
                  <div className="flex items-center justify-center gap-1 mb-3">
                    <div className="flex items-center gap-0.5 bg-white px-2 py-1 rounded-lg shadow-sm border border-neutral-200">
                      <span className="text-base">G</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-amber-400 text-sm">
                            {i < 4 ? '★' : '☆'}
                          </span>
                        ))}
                      </div>
                      <span className="text-sm font-bold text-neutral-900 ml-0.5">4.7</span>
                      <span className="text-xs text-neutral-600 ml-0.5">Stars 64 Reviews</span>
                    </div>
                  </div>

                  {/* Project details box */}
                  <div className="bg-neutral-100 rounded-lg px-3 py-2 mb-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <p className="text-xs text-neutral-600 mb-0.5">Towers</p>
                        <p className="text-sm font-bold text-neutral-900">C1, C2, C3</p>
                      </div>
                      <div>
                        <p className="text-xs text-neutral-600 mb-0.5">Configurations</p>
                        <p className="text-sm font-bold text-neutral-900">2,3 & 4 BHK</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs text-neutral-600 mb-0.5">Possession</p>
                        <p className="text-xs font-bold text-neutral-900 leading-tight">
                          C1 DEC 2027<br />
                          C2 MAR 2028<br />
                          C3 MAY 2030
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Dashed border offers box */}
                  <div className="rounded-lg border-2 border-dashed border-neutral-800 bg-gradient-to-br from-neutral-800 via-neutral-700 to-neutral-800 px-3 py-3 mb-3">
                    <div className="space-y-1 text-center">
                      <p className="text-xs md:text-sm font-semibold text-white">
                        Spot Booking Offers
                      </p>
                      <p className="text-xs md:text-sm font-semibold text-white">
                        Early Buy Discounts
                      </p>
                      <p className="text-xs md:text-sm font-semibold text-white">
                        Flexible Payment Plans
                      </p>
                    </div>
                  </div>

                  {/* Pricing info */}
                  <div className="text-center mb-3">
                    <p className="text-xs md:text-sm text-neutral-700 mb-1">
                      Luxurious <span className="font-bold">2, 3, 4 BHK & Duplex</span> Starts At
                    </p>
                    <p className="text-2xl md:text-3xl font-bold text-neutral-900">
                      ₹ 1.05 Cr <span className="text-base md:text-lg font-normal text-neutral-600">Onwards</span>
                    </p>
                  </div>

                  {/* Download Brochure button */}
                  <div className="flex justify-center">
                    <Link
                      href="#contact"
                      onClick={(e) => {
                        try { e.preventDefault() } catch {}
                        try { (window as any).anpLead?.open('Download Brochure') } catch {}
                      }}
                      className="bg-gradient-to-r from-orange-500 via-orange-400 to-amber-400 hover:from-orange-600 hover:via-orange-500 hover:to-amber-500 text-white font-semibold text-sm px-6 py-2 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl"
                    >
                      Download Brochure
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
