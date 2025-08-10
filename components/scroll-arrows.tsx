"use client"

import type React from "react"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRef } from "react"
import { cn } from "@/lib/utils"

export function ScrollArrows({
  targetRef,
  className,
  amount = 360,
}: {
  targetRef: React.RefObject<HTMLElement>
  className?: string
  amount?: number
}) {
  const anim = useRef<number | null>(null)
  const scrollBySmooth = (delta: number) => {
    const el = targetRef.current
    if (!el) return
    const start = el.scrollLeft
    const end = start + delta
    const duration = 420
    const startTs = performance.now()
    const step = (ts: number) => {
      const t = Math.min(1, (ts - startTs) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      el.scrollLeft = start + (end - start) * eased
      if (t < 1) anim.current = requestAnimationFrame(step)
    }
    if (anim.current) cancelAnimationFrame(anim.current)
    anim.current = requestAnimationFrame(step)
  }
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-1",
        className,
      )}
    >
      <div className="pointer-events-auto">
        <Button
          variant="outline"
          size="icon"
          aria-label="Scroll left"
          className="rounded-full bg-white/80 backdrop-blur-md border-[#cfe4f5] hover:bg-white"
          onClick={() => scrollBySmooth(-amount)}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>
      <div className="pointer-events-auto">
        <Button
          variant="outline"
          size="icon"
          aria-label="Scroll right"
          className="rounded-full bg-white/80 backdrop-blur-md border-[#cfe4f5] hover:bg-white"
          onClick={() => scrollBySmooth(amount)}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
