import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Building2, Car, Landmark, MapPinned, Shield, Trees, Users, Sparkles } from "lucide-react"

type Feature = { icon: React.ComponentType<{ className?: string }>; title: string; desc: string }

const left: Feature[] = [
  { icon: Building2, title: "9 Grand Towers", desc: "Rising 33 storeys high with 5 levels of car park and panoramic views." },
  { icon: Landmark, title: "Luxurious Arrival", desc: "Designer lobby with concierge, valet, and artful lighting." },
  { icon: Sparkles, title: "Residences for Every Lifestyle", desc: "Thoughtful 3, 4 & 5 BHK layouts crafted for comfort and privacy." },
]

const right: Feature[] = [
  { icon: MapPinned, title: "Seamless Connectivity", desc: "On the 4‑lane Baner–Hinjawadi Road with prime city access." },
  { icon: Trees, title: "Safe & Spacious", desc: "10.5 acres of prime land with a vehicle‑free amenity podium." },
  { icon: Shield, title: "Assured Security", desc: "24×7 surveillance, access control and managed entry." },
]

type FeatureItemProps = Feature & { align?: "left" | "right" }

function FeatureItem({ icon: Icon, title, desc, align = "left" }: FeatureItemProps) {
  return (
    <div className={cn("group flex items-start gap-3 max-w-[28rem]", align === "right" && "ml-auto")}
         role="listitem">
      <div className="shrink-0 h-10 w-10 rounded-full bg-[#0f4c81]/10 text-[#0f4c81] ring-1 ring-[#0f4c81]/25 flex items-center justify-center">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-[15px] md:text-base font-semibold text-neutral-900">{title}</div>
        <div className="mt-1 text-sm text-neutral-600 leading-relaxed">{desc}</div>
      </div>
    </div>
  )
}

export function FeatureShowcase() {
  return (
    <section aria-label="Project Highlights" className="relative py-16 md:py-28">
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_0%,#eef6ff_0%,transparent_70%)]" />

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <Badge className="bg-[#e6f3ff] text-[#0f4c81] border-[#cfe4f5]">Project Highlights</Badge>
          <h2 className="mt-3 text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900">
            Crafted for Modern Urban Living
          </h2>
          <p className="mt-3 text-neutral-600 md:text-lg">
            Elevated architecture, expansive green podiums and seamless city access come together to create a
            private sanctuary in the heart of Baner.
          </p>
        </div>

        {/* Metrics */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-xl border border-[#e6edf4] bg-white/70 backdrop-blur-sm p-4 flex items-center gap-3">
            <Trees className="h-5 w-5 text-[#0f4c81]" />
            <div>
              <div className="text-xl font-semibold text-neutral-900">10.5 Acres</div>
              <div className="text-xs text-neutral-600">Expansive development</div>
            </div>
          </div>
          <div className="rounded-xl border border-[#e6edf4] bg-white/70 backdrop-blur-sm p-4 flex items-center gap-3">
            <Building2 className="h-5 w-5 text-[#0f4c81]" />
            <div>
              <div className="text-xl font-semibold text-neutral-900">9 Towers</div>
              <div className="text-xs text-neutral-600">33 storeys each</div>
            </div>
          </div>
          <div className="rounded-xl border border-[#e6edf4] bg-white/70 backdrop-blur-sm p-4 flex items-center gap-3">
            <Car className="h-5 w-5 text-[#0f4c81]" />
            <div>
              <div className="text-xl font-semibold text-neutral-900">Vehicle‑Free</div>
              <div className="text-xs text-neutral-600">Amenity podium</div>
            </div>
          </div>
          <div className="rounded-xl border border-[#e6edf4] bg-white/70 backdrop-blur-sm p-4 flex items-center gap-3">
            <Shield className="h-5 w-5 text-[#0f4c81]" />
            <div>
              <div className="text-xl font-semibold text-neutral-900">24×7</div>
              <div className="text-xs text-neutral-600">Managed security</div>
            </div>
          </div>
        </div>

        {/* Main layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-8 md:gap-10">
          {/* Left list */}
          <div className="hidden lg:block space-y-6" role="list" aria-label="Left feature list">
            {left.map((f) => (
              <FeatureItem key={f.title} icon={f.icon} title={f.title} desc={f.desc} align="left" />
            ))}
          </div>

          {/* Center visual */}
          <div className="relative mx-auto">
            <div className="relative h-[300px] w-[300px] sm:h-[360px] sm:w-[360px] md:h-[420px] md:w-[420px] lg:h-[460px] lg:w-[460px] rounded-full overflow-hidden ring-4 ring-white shadow-[0_25px_60px_-20px_rgba(15,76,129,0.35)]">
              <Image
                src="/gallery/Ref 4.jpg"
                alt="ANP Baner Hills tower"
                fill
                priority
                className="object-cover"
              />
              {/* decorative ring */}
              <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-[#cfe4f5]/60" />

              {/* floating chips */}
              <div className="absolute left-4 top-4 sm:left-6 sm:top-6 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 shadow-sm border border-[#e6edf4] flex items-center gap-2">
                <Users className="h-4 w-4 text-[#0f4c81]" />
                <span className="text-xs font-medium text-neutral-800">3, 4 & 5 BHK</span>
              </div>
              <div className="absolute right-4 bottom-4 sm:right-6 sm:bottom-6 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 shadow-sm border border-[#e6edf4] flex items-center gap-2">
                <Car className="h-4 w-4 text-[#0f4c81]" />
                <span className="text-xs font-medium text-neutral-800">Vehicle‑free podium</span>
              </div>
            </div>
          </div>

          {/* Right list */}
          <div className="hidden lg:block space-y-6" role="list" aria-label="Right feature list">
            {right.map((f) => (
              <FeatureItem key={f.title} icon={f.icon} title={f.title} desc={f.desc} align="right" />
            ))}
          </div>
        </div>

        {/* Stacked list for <lg */}
        <div className="mt-8 grid gap-4 lg:hidden">
          {[...left, ...right].map((f) => (
            <div key={`m-${f.title}`} className="flex items-start gap-3 rounded-xl border border-[#e6edf4] bg-white p-3">
              <div className="shrink-0 h-9 w-9 rounded-full bg-[#0f4c81]/10 text-[#0f4c81] ring-1 ring-[#0f4c81]/25 flex items-center justify-center">
                <f.icon className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[15px] font-semibold text-neutral-900">{f.title}</div>
                <div className="text-sm text-neutral-600">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeatureShowcase
