"use client"

import Image from "next/image"
import { useEffect, useState, useCallback } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { SectionHeading } from "./section-heading"
import { CTAButton } from "@/components/ui/cta-button"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Download } from "lucide-react"

const images = [
  { src: "/gallery/1.jpeg", alt: "Kumar Parth Towers exterior view" },
  { src: "/gallery/2.jpeg", alt: "Kumar Parth Towers architecture" },
  { src: "/gallery/3.jpeg", alt: "Kumar Parth Towers premium amenities" },
  { src: "/gallery/4.jpeg", alt: "Kumar Parth Towers living spaces" },
  { src: "/gallery/5.jpeg", alt: "Kumar Parth Towers residence view" },
  { src: "/gallery/6.jpeg", alt: "Kumar Parth Towers luxury interiors" },
  { src: "/gallery/7.jpeg", alt: "Kumar Parth Towers modern design" },
]

export function Gallery() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<number>(0)

  const prev = useCallback(() => setActive((i) => (i - 1 + images.length) % images.length), [])
  const next = useCallback(() => setActive((i) => (i + 1) % images.length), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev()
      if (e.key === "ArrowRight") next()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, prev, next])

  return (
    <section id="gallery" aria-label="Gallery" className="py-20 md:py-28 bg-gradient-to-b from-orange-50/30 via-white to-orange-50/30">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title="Gallery"
          subtitle="A glimpse into serene, light-filled spaces crafted in white and warm gold."
          titleGradient
        />
        {/* CTA: Download Gallery Brochure */}
        <div className="mt-4 flex justify-center md:justify-end">
          <Link
            href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?download=gallery"
            target="_blank"
            aria-label="Download gallery brochure"
            data-anp-download="Download Gallery"
          >
            <CTAButton>
              <Download className="h-4 w-4 mr-2 text-amber-300" />
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-300 bg-clip-text text-transparent font-semibold">Download Gallery</span>
            </CTAButton>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setActive(i)
                setOpen(true)
              }}
              className="group relative aspect-[4/3] overflow-hidden rounded-md border border-orange-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/40 shadow-md"
              aria-label={"Open image " + (i + 1)}
            >
              <Image
                src={img.src || "/placeholder.svg"}
                alt={img.alt}
                fill
                className="object-cover transition-transform group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-5xl p-0 overflow-hidden bg-white border border-orange-100">
            <div className="relative w-full aspect-[16/10]">
              <Image
                src={images[active].src || "/placeholder.svg"}
                alt={images[active].alt}
                fill
                className="object-cover"
              />
              <div className="absolute inset-y-0 left-0 flex items-center p-2">
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full bg-white/95 text-orange-600 backdrop-blur-md border-orange-100 hover:bg-white shadow-md"
                  onClick={prev}
                  aria-label="Previous"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              </div>
              <div className="absolute inset-y-0 right-0 flex items-center p-2">
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full bg-white/95 text-orange-600 backdrop-blur-md border-orange-100 hover:bg-white shadow-md"
                  onClick={next}
                  aria-label="Next"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
