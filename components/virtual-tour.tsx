"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Play } from "lucide-react"
import { useState } from "react"

export function VirtualTour() {
  const [open, setOpen] = useState(false)

  return (
    <section id="tour" aria-label="Immersive Virtual Tour" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-0 md:px-6">
        <div className="px-4 md:px-0 md:flex items-end justify-between gap-8">
          <div className="max-w-2xl px-0 md:px-0">
            <p className="text-xs tracking-[0.3em] text-neutral-300">VIRTUAL TOUR</p>
            <h2 className="mt-3 px-0 text-3xl sm:text-4xl md:text-5xl font-semibold">Step Inside</h2>
            <p className="mt-4 text-neutral-300 md:text-lg px-0">
              Explore every detail from the comfort of your home with our immersive tour.
            </p>
          </div>
          <div className="hidden md:block px-0">
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 bg-transparent"
              onClick={() => setOpen(true)}
            >
              Launch Tour
            </Button>
          </div>
        </div>

        <div className="mt-8 md:mt-10 relative w-full">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src="/placeholder.svg?height=720&width=1280"
              alt="Interior view with floor-to-ceiling windows"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-neutral-950/40 pointer-events-none" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="bg-[#d4b46a] text-neutral-900 hover:bg-[#c7a95f] shadow-xl"
                    aria-label="Play virtual tour"
                  >
                    <Play className="h-5 w-5 mr-2" />
                    Play Tour
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0 overflow-hidden">
                  <div className="relative w-full aspect-video bg-black">
                    <video className="h-full w-full" controls poster="/placeholder.svg?height=720&width=1280">
                      <source src="" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
