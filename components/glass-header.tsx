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
        "sticky top-0 z-50 transition-all relative",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_8px_20px_-12px_rgba(249,115,22,0.15)] text-neutral-800"
          : "bg-white/90 backdrop-blur-sm text-neutral-800",
      )}
      role="banner"
    >
      {/* Gloss sheen overlay */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-50/30 via-transparent to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-orange-100/50" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <div className="h-16 flex items-center justify-between">
          <Link href="#" className="flex items-center gap-3" aria-label="Kumar Parth Towers - Home">
            <Image
              src="/kumarparthlogo.png"
              alt="Kumar Parth Towers logo"
              width={120}
              height={32}
              priority
              className="h-8 w-auto"
            />
            <span className="text-sm uppercase tracking-[0.25em] bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent font-semibold">KUMAR PARTH</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm text-neutral-600" aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-orange-400 transition-colors font-medium">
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
                className="md:hidden inline-flex items-center justify-center rounded-md p-2 hover:bg-orange-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/40"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5 text-neutral-700" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[60vw] p-0 overflow-hidden bg-gradient-to-b from-white to-orange-50/30 backdrop-blur-xl border-l border-orange-100">
                <div className="px-3 py-3">
                  <div className="px-2 py-1 text-[11px] uppercase tracking-[0.22em] text-orange-400/80 font-semibold">Navigation</div>
                  <nav className="mt-1 divide-y divide-orange-50 rounded-md border border-orange-100 bg-gradient-to-b from-white to-orange-50/20" aria-label="Mobile">
                    {mobileItems.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <a
                          href={item.href}
                          className="flex items-center justify-between px-4 py-3 text-neutral-700 hover:bg-orange-50/50 transition-colors"
                        >
                          <span className="flex items-center gap-3">
                            <item.icon className="h-4 w-4 text-orange-400" />
                            <span className="text-[15px]">{item.label}</span>
                          </span>
                          <ChevronRight className="h-4 w-4 text-orange-200" />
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
                        className="inline-flex items-center justify-center gap-3 rounded-md bg-gradient-to-r from-orange-400 to-amber-400 text-white px-4 py-2.5 text-sm hover:from-orange-500 hover:to-amber-500 shadow-md"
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
