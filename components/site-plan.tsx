"use client"

import Image from "next/image"
import Link from "next/link"
import { SectionHeading } from "./section-heading"
import { Button } from "@/components/ui/button"

export function SitePlan() {
  return (
    <section id="site-plan" aria-label="Site Plan" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Site Plan"
          title="Master Layout & Key Highlights"
          subtitle="Preview the master site plan with zones, entries, and amenity placement. Download the detailed PDF for closer review."
        />

        {/* Hero master plan image */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-2">
            <div className="relative aspect-[21/9] overflow-hidden rounded-md border border-[#cfe4f5] bg-white">
              <Image
                unoptimized
                src="https://picsum.photos/seed/siteplan-master/1800/1100"
                alt="Master site plan"
                fill
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <div className="rounded-md bg-white/85 backdrop-blur-sm border border-[#cfe4f5] px-3 py-2 text-[13px] text-neutral-700">
                  Tip: Click the button to download the full-resolution site plan for zoomed details.
                </div>
              </div>
            </div>
            {/* Download (mobile/tablet): centered below image */}
            <div className="mt-4 flex items-center justify-center gap-3 lg:hidden">
              <Link
                href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?siteplan=master"
                target="_blank"
              >
                <Button>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4 mr-2">
                    <path d="M12 3a1 1 0 0 1 1 1v8.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L11 12.586V4a1 1 0 0 1 1-1Z"/>
                    <path d="M5 20a2 2 0 0 1-2-2v-2a1 1 0 1 1 2 0v2h14v-2a1 1 0 1 1 2 0v2a2 2 0 0 1-2 2H5Z"/>
                  </svg>
                  Download Master Plan
                </Button>
              </Link>
              <span className="text-sm text-neutral-600">PDF • ~2 MB</span>
            </div>
          </div>

          {/* Highlights */}
          <div>
            <div className="rounded-md border border-[#cfe4f5] bg-white p-5">
              <h3 className="text-base font-semibold text-neutral-900">Highlights</h3>
              <ul className="mt-3 space-y-3 text-sm text-neutral-700">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#eef6fd] text-[#0f4c81]">
                    1
                  </span>
                  Grand entry boulevard with landscaped arrival plaza
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#eef6fd] text-[#0f4c81]">
                    2
                  </span>
                  Vehicle-free central podium with kids’ play and seating courts
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#eef6fd] text-[#0f4c81]">
                    3
                  </span>
                  Clubhouse zone adjacent to the pool deck and fitness lawn
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#eef6fd] text-[#0f4c81]">
                    4
                  </span>
                  Separate service entry and internal circulation for smooth traffic
                </li>
              </ul>
            </div>
            {/* Download (desktop): centered below highlights */}
            <div className="mt-4 hidden lg:flex items-center justify-center gap-3">
              <Link
                href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?siteplan=master"
                target="_blank"
              >
                <Button>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4 mr-2">
                    <path d="M12 3a1 1 0 0 1 1 1v8.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L11 12.586V4a1 1 0 0 1 1-1Z"/>
                    <path d="M5 20a2 2 0 0 1-2-2v-2a1 1 0 1 1 2 0v2h14v-2a1 1 0 1 1 2 0v2a2 2 0 0 1-2 2H5Z"/>
                  </svg>
                  Download Master Plan
                </Button>
              </Link>
              <span className="text-sm text-neutral-600">PDF • ~2 MB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
