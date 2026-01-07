import Image from "next/image"
import Link from "next/link"
import { SectionHeading } from "./section-heading"
import { CTAButton } from "@/components/ui/cta-button"
import { Download } from "lucide-react"

type Amenity = {
  title: string
  img: string
  alt: string
}

const amenities: Amenity[] = [
  {
    title: "Wellness Club",
    img: "https://images.unsplash.com/photo-1554344728-77cf90d9ed26?auto=format&fit=crop&w=1600&q=80",
    alt: "Wellness club with Technogym equipment",
  },
  {
    title: "Spa Suites",
    img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=80",
    alt: "Marble spa suite with steam",
  },
  {
    title: "Private Valet",
    img: "https://images.pexels.com/photos/33353497/pexels-photo-33353497.jpeg",
    alt: "Private valet arrival",
  },
  {
    title: "Residents’ Lounge",
    img: "https://images.pexels.com/photos/3124079/pexels-photo-3124079.jpeg",
    alt: "Residents’ lounge",
  },
  {
    title: "Smart Living",
    img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1600&q=80",
    alt: "Smart home controls",
  },
  {
    title: "Temperature Controlled Swimming Pool",
    img: "https://images.pexels.com/photos/7041618/pexels-photo-7041618.jpeg",
    alt: "Indoor temperature controlled swimming pool",
  },
  {
    title: "Lazy River",
    img: "/gallery/Ref%202.png",
    alt: "Winding lazy river pool",
  },
  {
    title: "Garden",
    img: "https://images.pexels.com/photos/59321/pexels-photo-59321.jpeg",
    alt: "Manicured garden with pathways",
  },
  {
    title: "Golf Cart",
    img: "https://images.pexels.com/photos/9207192/pexels-photo-9207192.jpeg",
    alt: "Golf cart for community transit",
  },
]

export function Amenities() {
  return (
    <section id="amenities" aria-label="Amenities" className="py-20 md:py-28 bg-gradient-to-b from-white via-orange-50/30 to-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          title="Amenities"
          subtitle="Curated spaces that balance tranquility and vitality, crafted for modern living."
          titleGradient
        />
        {/* CTA: Download Amenities Brochure */}
        <div className="mt-4 flex justify-center md:justify-end">
          <Link
            href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf?download=amenities"
            target="_blank"
            aria-label="Download amenities brochure"
            data-anp-download="Download Amenities"
          >
            <CTAButton>
              <Download className="h-4 w-4 mr-2 text-amber-300" />
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-300 bg-clip-text text-transparent font-semibold">Download Amenities</span>
            </CTAButton>
          </Link>
        </div>

        {/* Horizontal scroller with 4x3 image cards and left-bottom subtitle overlay */}
        <div className="mt-8 relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white to-transparent rounded-l-md z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent rounded-r-md z-10" />

          <div
            className="flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] pb-2"
            aria-label="Amenities carousel"
          >
            {(() => {
              const order = [
                "Garden",
                "Golf Cart",
                "Spa Suites",
                "Private Valet",
                "Residents’ Lounge",
                "Smart Living",
                "Temperature Controlled Swimming Pool",
                "Lazy River",
                "Wellness Club",
              ]
              const rank = (title: string) => {
                const i = order.indexOf(title)
                return i === -1 ? Number.MAX_SAFE_INTEGER : i
              }
              return amenities
                .slice()
                .sort((a, b) => rank(a.title) - rank(b.title))
                .map((a) => (
              <div
                key={a.title}
                className="snap-start relative min-w-[260px] sm:min-w-[320px] aspect-[4/3] overflow-hidden rounded-md border border-orange-100 bg-white shadow-md"
              >
                <Image src={a.img || "/placeholder.svg"} alt={a.alt} fill className="object-cover" />
                {/* Bottom gradient for legibility */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/90 via-white/40 to-transparent" />
                {/* Left-bottom subtitle overlay */}
                <div className="absolute left-3 bottom-3">
                  <span className="inline-flex items-center rounded-md bg-white/95 backdrop-blur-sm px-2.5 py-1 text-xs font-medium text-orange-600 ring-1 ring-orange-100 shadow-sm">
                    {a.title}
                  </span>
                </div>
              </div>
            ))
            })()}
          </div>
        </div>
      </div>
    </section>
  )
}
