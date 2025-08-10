"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Maximize2, Play } from "lucide-react"
import { SectionHeading } from "./section-heading"

export function VirtualVisit() {
  const [open, setOpen] = useState(false)

  return (
    <section id="visit" aria-label="Virtual Site Visit" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Virtual Site Visit"
          title="Immerse Yourself"
          subtitle="Explore every space with a cinematic walkthrough and 360° perspectives."
        />

        <div className="mt-8 relative w-full">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-[#cfe4f5]">
            <Image
              src="/placeholder.svg?height=720&width=1280"
              alt="Interior preview with immersive perspective"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-white/20 pointer-events-none" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                size="lg"
                onClick={() => setOpen(true)}
                className="bg-[#9fd2f9] text-neutral-900 hover:bg-[#8bc8f5] shadow-lg"
                aria-label="Play virtual tour"
              >
                <Play className="h-5 w-5 mr-2" />
                Play Tour
              </Button>
            </div>
          </div>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-5xl p-0 overflow-hidden bg-white">
            <DialogHeader className="px-4 pt-4">
              <DialogTitle className="flex items-center gap-2">
                <Maximize2 className="h-4 w-4 text-[#3a8ac2]" />
                Virtual Tour
              </DialogTitle>
            </DialogHeader>
            <div className="relative w-full aspect-video bg-black">
              <video className="h-full w-full" controls poster="/placeholder.svg?height=720&width=1280">
                <source src="" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
