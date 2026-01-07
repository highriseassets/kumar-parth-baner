"use client"

import Image from "next/image"
import Link from "next/link"
import { SectionHeading } from "./section-heading"
import { Button } from "@/components/ui/button"
import { CTAButton } from "@/components/ui/cta-button"

export function SitePlan() {
  return (
    <section id="site-plan" aria-label="Site Plan" className="py-16 md:py-24 bg-gradient-to-b from-white via-orange-50/30 to-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Site Plan"
          title="Master Layout & Key Highlights"
          subtitle="Preview the master site plan with zones, entries, and amenity placement. Download the detailed PDF for closer review."
          titleGradient
        />

        {/* On desktop: image left (span 2), download panel right (span 1). Mobile: stacked. */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-start">
          {/* Image area */}
          <div className="lg:col-span-2 order-1">
            <div className="relative aspect-[21/9] overflow-hidden rounded-md border border-orange-100 bg-white shadow-md">
              <Image
                src="/masterlayout.jpg"
                alt="Master site plan"
                fill
                className="object-cover blur-[8px]"
              />
            </div>
          </div>

          {/* Download panel (right on desktop) */}
          <div className="order-2 lg:col-span-1 lg:mt-0 mt-2 flex lg:flex-col items-center lg:items-end justify-center lg:justify-start gap-3">
            <Link
              href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?siteplan=master"
              target="_blank"
              aria-label="Download master plan"
              data-anp-download="Download Master Plan"
            >
              <CTAButton>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4 mr-2 text-amber-300">
                  <path d="M12 3a1 1 0 0 1 1 1v8.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L11 12.586V4a1 1 0 0 1 1-1Z"/>
                  <path d="M5 20a2 2 0 0 1-2-2v-2a1 1 0 1 1 2 0v2h14v-2a1 1 0 1 1 2 0v2a2 2 0 0 1-2 2H5Z"/>
                </svg>
                <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-300 bg-clip-text text-transparent font-semibold">
                  Download Master Plan
                </span>
              </CTAButton>
            </Link>
            <span className="text-sm text-neutral-600">PDF • ~2 MB</span>
          </div>

        
        </div>
      </div>
    </section>
  )
}
