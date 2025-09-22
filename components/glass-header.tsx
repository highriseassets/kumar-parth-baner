"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { CTAButton } from "@/components/ui/cta-button"
import { cn } from "@/lib/utils"
import {
  Menu,
  IndianRupee,
  Ruler,
  Sparkles,
  Images,
  MapPin,
  PlayCircle,
  Star,
  Phone,
  MessageCircle,
  ChevronRight,
} from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useEffect, useState } from "react"

const navItems = [
  { href: "#price", label: "Price" },
  { href: "#site-plan", label: "Site Plan" },
  { href: "#amenities", label: "Amenities" },
  { href: "#gallery", label: "Gallery" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Contact" },
]

const mobileItems: Array<{
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}> = [
  { href: "#price", label: "Price", icon: IndianRupee },
  { href: "#site-plan", label: "Site Plan", icon: Ruler },
  { href: "#amenities", label: "Amenities", icon: Sparkles },
  { href: "#gallery", label: "Gallery", icon: Images },

  { href: "#contact", label: "Contact", icon: Phone },
]

export function GlassHeader() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all text-white relative",
        scrolled
          ? "bg-black shadow-[0_8px_20px_-12px_rgba(0,0,0,0.45)]"
          : "bg-black",
      )}
      role="banner"
    >
      {/* Gloss sheen overlay */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-white/10" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <div className="h-16 flex items-center justify-between">
          <Link href="#" className="flex items-center gap-3" aria-label="ANP Baner Hills - Home">
            <Image
              src="/logo-anp-header.png"
              alt="ANP Privado logo"
              width={120}
              height={32}
              priority
              className="h-8 w-auto"
            />
            <span className="text-sm uppercase tracking-[0.25em] text-white">ANP PRIVADO</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm text-white/90" aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-white transition-colors">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <CTAButton asChild className="hidden sm:inline-flex">
              <Link href="#contact">Enquire</Link>
            </CTAButton>

            <Sheet>
              <SheetTrigger
                className="md:hidden inline-flex items-center justify-center rounded-md p-2 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5 text-white" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[60vw] p-0 overflow-hidden bg-white/80 backdrop-blur-xl border-l border-[#e6edf4]">
                <div className="px-3 py-3">
                  <div className="px-2 py-1 text-[11px] uppercase tracking-[0.22em] text-neutral-500">Navigation</div>
                  <nav className="mt-1 divide-y divide-[#eef4f9] rounded-md border border-[#eef4f9] bg-white/70" aria-label="Mobile">
                    {mobileItems.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <a
                          href={item.href}
                          className="flex items-center justify-between px-4 py-3 text-neutral-800 hover:bg-white transition-colors"
                        >
                          <span className="flex items-center gap-3">
                            <item.icon className="h-4 w-4 text-neutral-500" />
                            <span className="text-[15px]">{item.label}</span>
                          </span>
                          <ChevronRight className="h-4 w-4 text-neutral-400" />
                        </a>
                      </SheetClose>
                    ))}
                  </nav>
                </div>

                <div className="px-3 pb-4">
                  <div className="grid grid-cols-1 gap-2">
                    <SheetClose asChild>
                      <button
                        type="button"
                        onClick={() => {
                          try { (window as any).anpLead?.open('Enquiry'); } catch {}
                        }}
                        className="inline-flex items-center justify-center gap-3 rounded-md bg-neutral-900 text-white px-4 py-2.5 text-sm hover:bg-black"
                      >
                        Enquire
                      </button>
                    </SheetClose>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
