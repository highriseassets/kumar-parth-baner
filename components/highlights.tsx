import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BedDouble, Bath, Car, Trees, Shield, MapPin } from "lucide-react"
import Image from "next/image"

export function Highlights() {
  const items = [
    { icon: BedDouble, label: "Master Suites", desc: "Expansive bedrooms with private terraces and skyline views." },
    { icon: Bath, label: "Spa Bathrooms", desc: "Stone-clad ensuites with rain showers and sculptural tubs." },
    { icon: Car, label: "Private Valet", desc: "Secure arrival lounge and 24/7 concierge-managed parking." },
    { icon: Trees, label: "Sky Garden", desc: "Lush outdoor sanctuaries curated by award-winning landscapers." },
    { icon: Shield, label: "Discreet Security", desc: "Biometric access and hotel-grade privacy protocols." },
    { icon: MapPin, label: "Prime Location", desc: "Moments from couture, culture, and Michelin dining." },
  ]

  return (
    <section id="highlights" aria-label="Property Highlights" className="py-20 md:py-28 bg-gradient-to-b from-orange-50/30 via-white to-orange-50/30">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="md:flex items-end justify-between gap-8">
          <div className="max-w-2xl">
            <Badge variant="secondary" className="bg-orange-50 text-orange-600 border-orange-100">
              Crafted Details
            </Badge>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold bg-gradient-to-r from-orange-400 via-amber-400 to-orange-300 bg-clip-text text-transparent">Property Highlights</h2>
            <p className="mt-4 text-neutral-700 md:text-lg">
              Every element is meticulously considered to create a serene, sophisticated living experience.
            </p>
          </div>
          <div className="hidden md:block">
            <Image
              src="/placeholder.svg?height=160&width=240"
              alt="Detail of marble and brass finishes"
              width={240}
              height={160}
              className="rounded-lg border border-orange-100 shadow-md"
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, label, desc }) => (
            <Card key={label} className="bg-gradient-to-br from-white to-orange-50/30 border-orange-100 hover:shadow-md transition-all">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-full bg-gradient-to-br from-orange-100 to-amber-100 text-orange-500 flex items-center justify-center ring-1 ring-orange-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-neutral-900">{label}</h3>
                    <p className="mt-1 text-sm text-neutral-600">{desc}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
