"use client"

import Image from "next/image"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { SectionHeading } from "./section-heading"
import { Square, IndianRupee } from 'lucide-react'

type UnitOption = {
  title: string
  carpetArea: string
  price: string
  src: string
  alt: string
  downloadHref?: string
}

const units: UnitOption[] = [
  {
    title: "3 BHK",
    carpetArea: "1250 – 1350 Sq.Ft.",
    price: "₹ 2.7 Cr*",
    src: "/layout/layout.png",
    alt: "3 BHK plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=3bhk",
  },
  {
    title: "3 BHK Large",
    carpetArea: "1400 – 1450 Sq.Ft.",
    price: "₹ 3 Cr*",
    src: "/layout/layout.png",
    alt: "3 BHK Large plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=3bhk-large",
  },
  {
    title: "4 BHK",
    carpetArea: "1800 – 1850 Sq.Ft.",
    price: "₹ 4 Cr*",
    src: "/layout/layout.png",
    alt: "4 BHK plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=4bhk",
  },
  {
    title: "4 BHK Large",
    carpetArea: "2250 – 2350 Sq.Ft.",
    price: "₹ 5 Cr*",
    src: "/layout/layout.png",
    alt: "4 BHK Large plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=4bhk-large",
  },
  {
    title: "5 BHK",
    carpetArea: "4600 – 4900 Sq.Ft.",
    price: "₹ 13.50 Cr onwards",
    src: "/layout/layout.png",
    alt: "5 BHK plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=5bhk",
  },
]

function PlanCard({ u, className = "" }: { u: UnitOption; className?: string }) {
  return (
    <Card className={`group relative overflow-hidden border-neutral-800 bg-black/60 p-0 gap-0 text-white ${className}`}>
      <div className="relative aspect-[4/3] w-full">
        <Image unoptimized src={u.src} alt={u.alt} fill className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
        {/* Icon-only download top-right */}
        {u.downloadHref && (
          <div className="absolute top-3 right-3 z-10">
            <Link
              href={u.downloadHref}
              target="_blank"
              aria-label={`Download ${u.title} plan`}
              data-anp-download={`Download ${u.title} plan`}
              className="inline-flex items-center justify-center rounded-md bg-black/70 border border-neutral-800 p-2 text-white hover:bg-black"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                <path d="M12 3a1 1 0 0 1 1 1v8.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L11 12.586V4a1 1 0 0 1 1-1Z"/>
                <path d="M5 20a2 2 0 0 1-2-2v-2a1 1 0 1 1 2 0v2h14v-2a1 1 0 1 1 2 0v2a2 2 0 0 1-2 2H5Z"/>
              </svg>
            </Link>
          </div>
        )}
        {/* Info panel */}
        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="mx-2.5 mb-2.5 rounded-md bg-black/70 backdrop-blur supports-[backdrop-filter]:bg-black/60 border border-neutral-800 shadow-sm">
            <div className="px-3 py-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 text-white px-2.5 py-1 text-[12px] font-semibold ring-1 ring-neutral-800">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
                  <path d="M12.707 2.293a1 1 0 0 0-1.414 0l-8 8A1 1 0 0 0 4 12h1v7a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4h2v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7h1a1 1 0 0 0 .707-1.707l-8-8Z"/>
                </svg>
                {u.title}
              </div>
              <div className="mt-2 space-y-1.5 text-[13px] text-white/90">
                <div className="flex items-center gap-2">
                  <Square className="h-4 w-4 text-white/70" />
                  <span className="font-medium text-white">Carpet Area:</span>
                  <span className="ml-1">{u.carpetArea}</span>
                </div>
                <div className="flex items-center gap-2">
                  <IndianRupee className="h-4 w-4 text-white/70" />
                  <span className="font-medium text-white">Starts From:</span>
                  <span className="ml-1">{u.price}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

export function Price() {
  return (
    <section id="price" aria-label="Pricing" className="py-20 md:py-28 bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Pricing Overview"
          title="Configurations &  Pricing"
          subtitle="Choose from our 3 and 4 BHK residences. Download detailed plans for each option."
          inverted
          titleGradient
        />

        {/* Compact comparison */}
        <div className="mt-8">
          <div className="overflow-x-auto border border-neutral-800 rounded-lg bg-black/60">
            <table className="w-full text-left text-sm text-white">
              <thead className="bg-white/5 text-[#b74632]">
                <tr>
                  <th className="px-4 md:px-5 py-2.5 font-semibold">Configuration</th>
                  <th className="px-4 md:px-5 py-2.5 font-semibold">Carpet Area</th>
                  <th className="px-4 md:px-5 py-2.5 font-semibold">Starts From</th>
                  <th className="px-4 md:px-5 py-2.5 font-semibold">Plan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800">
                {units.map((u) => (
                  <tr key={`row-${u.title}`} className="hover:bg-white/5">
                    <td className="px-4 md:px-5 py-2.5 font-medium text-white">{u.title}</td>
                    <td className="px-4 md:px-5 py-2.5 text-white/90">{u.carpetArea}</td>
                    <td className="px-4 md:px-5 py-2.5 text-white/90">{u.price}</td>
                    <td className="px-4 md:px-5 py-2.5">
                      {u.downloadHref ? (
                        <Link
                          href={u.downloadHref}
                          target="_blank"
                          aria-label={`Download ${u.title} plan`}
                          data-anp-download={`Download ${u.title} plan`}
                          className="inline-flex items-center justify-center text-white hover:text-white/90"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                            <path d="M12 3a1 1 0 0 1 1 1v8.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L11 12.586V4a1 1 0 0 1 1-1Z"/>
                            <path d="M5 20a2 2 0 0 1-2-2v-2a1 1 0 1 1 2 0v2h14v-2a1 1 0 1 1 2 0v2a2 2 0 0 1-2 2H5Z"/>
                          </svg>
                        </Link>
                      ) : (
                        <span className="text-white/50">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile scroller / Desktop grid for pricing cards */}
        <div className="mt-10">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory sm:hidden [-ms-overflow-style:none] [scrollbar-width:none]" aria-label="Pricing options" tabIndex={0}>
            {units.map((u) => (
              <PlanCard key={`pm-${u.title}`} u={u} className="snap-start min-w-[82%]" />
            ))}
          </div>

          <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {units.map((u) => (
              <PlanCard key={`pd-${u.title}`} u={u} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
