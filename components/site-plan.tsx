"use client"

import Image from "next/image"
import Link from "next/link"
import { SectionHeading } from "./section-heading"
import { Button } from "@/components/ui/button"
import { CTAButton } from "@/components/ui/cta-button"

export function SitePlan() {
  return (
    <section id="site-plan" aria-label="Site Plan" className="py-16 md:py-24 bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Site Plan"
          title="Master Layout & Key Highlights"
          subtitle="Preview the master site plan with zones, entries, and amenity placement. Download the detailed PDF for closer review."
          inverted
          titleGradient
        />

        {/* On desktop: image left (span 2), download panel right (span 1). Mobile: stacked. */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-start">
          {/* Image area */}
          <div className="lg:col-span-2 order-1">
            <div className="relative aspect-[21/9] overflow-hidden rounded-md border border-neutral-800 bg-black/60">
              <Image
                unoptimized
                src="/gallery/Ref%203.jpg"
                alt="Master site plan"
                fill
                className="object-cover blur-[6px]"
              />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <div className="rounded-md bg-black/60 backdrop-blur-sm border border-neutral-800 px-3 py-2 text-[13px] text-white/85">
                  Tip: Click the button to download the full-resolution site plan for zoomed details.
                </div>
              </div>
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
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4 mr-2 text-[#9fd2f9]">
                  <path d="M12 3a1 1 0 0 1 1 1v8.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L11 12.586V4a1 1 0 0 1 1-1Z"/>
                  <path d="M5 20a2 2 0 0 1-2-2v-2a1 1 0 1 1 2 0v2h14v-2a1 1 0 1 1 2 0v2a2 2 0 0 1-2 2H5Z"/>
                </svg>
                <span className="bg-gradient-to-r from-white via-[#e6f3ff] to-[#9fd2f9] bg-clip-text text-transparent font-semibold">
                  Download Master Plan
                </span>
              </CTAButton>
            </Link>
            <span className="text-sm text-white/70">PDF • ~2 MB</span>
          </div>

        
        </div>
      </div>
    </section>
  )
}
