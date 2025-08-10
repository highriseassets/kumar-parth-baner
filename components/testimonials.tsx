"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { SectionHeading } from "./section-heading"

const testimonials = [
  {
    name: "E. Sinclair",
    quote: "A serene, light-filled retreat. The craftsmanship and service set a new benchmark.",
    initials: "ES",
    title: "Founder, Private Office",
  },
  {
    name: "M. Chen",
    quote: "Discreet luxury with an effortless lifestyle. Every detail is refined.",
    initials: "MC",
    title: "Investor",
  },
  {
    name: "R. Alvarez",
    quote: "The virtual visit convinced us—experiencing the spaces felt immersive and real.",
    initials: "RA",
    title: "Art Patron",
  },
]

export function Testimonials() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    let raf = 0
    let prev = performance.now()
    const speed = 0.03
    const step = (now: number) => {
      const dt = now - prev
      prev = now
      if (!paused) {
        el.scrollLeft = (el.scrollLeft + dt * speed) % (el.scrollWidth - el.clientWidth || 1)
      }
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [paused])

  return (
    <section id="testimonials" aria-label="Testimonials" className="py-20 md:py-28 bg-[#f7fbff]">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Endorsements from discerning residents who value privacy and design excellence."
        />

        <div
          ref={scrollerRef}
          className="mt-10 flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2 [-ms-overflow-style:none] [scrollbar-width:none]"
          style={{ scrollBehavior: "smooth" }}
          aria-label="Client testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex gap-6">
            {testimonials.concat(testimonials).map((t, i) => (
              <Card key={i} className="snap-center min-w-[320px] max-w-sm bg-white border-[#cfe4f5]">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 ring-1 ring-[#cfe4f5]">
                      <AvatarFallback className="bg-[#eaf4fb] text-[#3a8ac2]">{t.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{t.name}</p>
                      <p className="text-xs text-neutral-600">{t.title}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-[#f5b400]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-neutral-800">
                    {"“"}
                    {t.quote}
                    {"”"}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
