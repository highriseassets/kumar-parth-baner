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
  { src: "/placeholder.svg?height=1100&width=1600", alt: "Living room with glass walls and ocean hue" },
  { src: "/placeholder.svg?height=1100&width=1600", alt: "Minimal kitchen with ice blue accents" },
  { src: "/placeholder.svg?height=1100&width=1600", alt: "Spa bathroom in white marble" },
  { src: "/placeholder.svg?height=1100&width=1600", alt: "Sky terrace with ice blue horizon" },
  { src: "/placeholder.svg?height=1100&width=1600", alt: "Bedroom in soft blue tones" },
  { src: "/placeholder.svg?height=1100&width=1600", alt: "Residents lounge minimal design" },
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
    <section id="gallery" aria-label="Gallery" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title="Gallery"
          subtitle="A glimpse into serene, light-filled spaces crafted in white and ice blue."
        />
        {/* CTA: Download Gallery Brochure */}
        <div className="mt-4 flex justify-center md:justify-end">
          <Link
            href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?download=gallery"
            target="_blank"
            aria-label="Download gallery brochure"
          >
            <CTAButton>
              <Download className="h-4 w-4 mr-2 text-[#9fd2f9]" />
              <span className="bg-gradient-to-r from-white via-[#e6f3ff] to-[#9fd2f9] bg-clip-text text-transparent font-semibold">Download Gallery</span>
            </CTAButton>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => {
                setActive(i)
                setOpen(true)
              }}
              className="group relative aspect-[4/3] overflow-hidden rounded-md border border-[#cfe4f5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9fd2f9]"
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
          <DialogContent className="max-w-5xl p-0 overflow-hidden bg-white">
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
                  className="rounded-full bg-white/80 backdrop-blur-md border-[#cfe4f5]"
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
                  className="rounded-full bg-white/80 backdrop-blur-md border-[#cfe4f5]"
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
