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
    title: "2 BHK Type 2",
    carpetArea: "890 sqft",
    price: "₹ 1.33 Cr* Onwards",
    src: "/layout/layout.png",
    alt: "2 BHK Type 2 plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=2bhk-type2",
  },
  {
    title: "3 BHK",
    carpetArea: "1062 sqft",
    price: "₹ 1.66 Cr* Onwards",
    src: "/layout/layout.png",
    alt: "3 BHK plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=3bhk",
  },
  {
    title: "3 BHK Type 1",
    carpetArea: "1306 sqft",
    price: "₹ 1.95 Cr* Onwards",
    src: "/layout/layout.png",
    alt: "3 BHK Type 1 plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=3bhk-type1",
  },
  {
    title: "3 BHK Type 2",
    carpetArea: "1386 sqft",
    price: "₹ 2.07 Cr* Onwards",
    src: "/layout/layout.png",
    alt: "3 BHK Type 2 plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=3bhk-type2",
  },
  {
    title: "3 BHK Type 3",
    carpetArea: "1391 sqft",
    price: "₹ 2.12 Cr* Onwards",
    src: "/layout/layout.png",
    alt: "3 BHK Type 3 plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=3bhk-type3",
  },
  {
    title: "4 BHK Type 1",
    carpetArea: "1843 sqft",
    price: "₹ 2.74 Cr* Onwards",
    src: "/layout/layout.png",
    alt: "4 BHK Type 1 plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=4bhk-type1",
  },
  {
    title: "4 BHK Type 2",
    carpetArea: "2158 sqft",
    price: "₹ 3.28 Cr* Onwards",
    src: "/layout/layout.png",
    alt: "4 BHK Type 2 plan",
    downloadHref: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?plan=4bhk-type2",
  },
]

function PlanCard({ u, className = "" }: { u: UnitOption; className?: string }) {
  return (
    <Card className={`group relative overflow-hidden border border-orange-100 bg-gradient-to-br from-white to-orange-50/30 shadow-lg p-0 gap-0 ${className}`}>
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
              className="inline-flex items-center justify-center rounded-md bg-white/95 border border-orange-100 p-2 text-orange-400 hover:bg-white shadow-md"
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
          <div className="mx-2.5 mb-2.5 rounded-md bg-gradient-to-br from-white to-orange-50/40 backdrop-blur border border-orange-100 shadow-lg">
            <div className="px-3 py-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-100 to-amber-100 text-orange-600 px-2.5 py-1 text-[12px] font-semibold ring-1 ring-orange-100">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
                  <path d="M12.707 2.293a1 1 0 0 0-1.414 0l-8 8A1 1 0 0 0 4 12h1v7a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4h2v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7h1a1 1 0 0 0 .707-1.707l-8-8Z"/>
                </svg>
                {u.title}
              </div>
              <div className="mt-2 space-y-1.5 text-[13px] text-neutral-700">
                <div className="flex items-center gap-2">
                  <Square className="h-4 w-4 text-orange-400" />
                  <span className="font-medium text-neutral-900">Carpet Area:</span>
                  <span className="ml-1">{u.carpetArea}</span>
                </div>
                <div className="flex items-center gap-2">
                  <IndianRupee className="h-4 w-4 text-orange-400" />
                  <span className="font-medium text-neutral-900">Starts From:</span>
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
    <section id="price" aria-label="Pricing" className="py-20 md:py-28 bg-gradient-to-b from-orange-50/30 via-white to-orange-50/30">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Pricing Overview"
          title="Configurations &  Pricing"
          subtitle="STARTING FROM ₹1.33CR* ONWARDS - Choose from our 2, 3 and 4 BHK residences. Download detailed plans for each option."
          titleGradient
        />

        {/* Compact comparison */}
        <div className="mt-8">
          <div className="overflow-x-auto border border-orange-100 rounded-lg bg-gradient-to-br from-white to-orange-50/20 shadow-md">
            <table className="w-full text-left text-sm">
              <thead className="bg-gradient-to-r from-orange-50 to-amber-50/50 text-orange-600">
                <tr>
                  <th className="px-4 md:px-5 py-2.5 font-semibold">Configuration</th>
                  <th className="px-4 md:px-5 py-2.5 font-semibold">Carpet Area</th>
                  <th className="px-4 md:px-5 py-2.5 font-semibold">Starts From</th>
                  <th className="px-4 md:px-5 py-2.5 font-semibold">Plan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-orange-100">
                {units.map((u) => (
                  <tr key={`row-${u.title}`} className="hover:bg-orange-50/30">
                    <td className="px-4 md:px-5 py-2.5 font-medium text-neutral-900">{u.title}</td>
                    <td className="px-4 md:px-5 py-2.5 text-neutral-700">{u.carpetArea}</td>
                    <td className="px-4 md:px-5 py-2.5 text-neutral-700">{u.price}</td>
                    <td className="px-4 md:px-5 py-2.5">
                      {u.downloadHref ? (
                        <Link
                          href={u.downloadHref}
                          target="_blank"
                          aria-label={`Download ${u.title} plan`}
                          data-anp-download={`Download ${u.title} plan`}
                          className="inline-flex items-center justify-center text-orange-400 hover:text-orange-500"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                            <path d="M12 3a1 1 0 0 1 1 1v8.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L11 12.586V4a1 1 0 0 1 1-1Z"/>
                            <path d="M5 20a2 2 0 0 1-2-2v-2a1 1 0 1 1 2 0v2h14v-2a1 1 0 1 1 2 0v2a2 2 0 0 1-2 2H5Z"/>
                          </svg>
                        </Link>
                      ) : (
                        <span className="text-neutral-400">—</span>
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
