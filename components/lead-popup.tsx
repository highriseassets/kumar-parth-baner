"use client"

import React, { useEffect, useState } from "react"
import { X, IndianRupee, PhoneCall } from "lucide-react"
import { cn } from "@/lib/utils"

export default function LeadPopup() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [interest, setInterest] = useState("")
  const [waOptIn, setWaOptIn] = useState(true)

  // Auto-open after 4 seconds, only if not previously dismissed or submitted
  useEffect(() => {
    let t: number | undefined
    try {
      const submitted = localStorage.getItem("lead_submitted") === "1"
      const dismissed = localStorage.getItem("lead_dismissed") === "1"
      if (!submitted && !dismissed) {
        t = window.setTimeout(() => setOpen(true), 4000)
      }
    } catch {}
    return () => {
      if (t) window.clearTimeout(t)
    }
  }, [])

  const canSubmit = name.trim().length > 1 && phone.trim().length >= 10 && interest

  function handleClose() {
    setOpen(false)
    try {
      localStorage.setItem("lead_dismissed", "1")
    } catch {}
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const msg = encodeURIComponent(
      `ANP Baner Hills – Lead Capture\nName: ${name}\nPhone: ${phone}\nInterested In: ${interest}\nWhatsApp Opt-in: ${waOptIn ? "Yes" : "No"}`
    )
    const wa = `https://wa.me/?text=${msg}`
    window.open(wa, "_blank")
    setOpen(false)
    try {
      localStorage.setItem("lead_submitted", "1")
    } catch {}
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-3">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={handleClose} />
      <div className="relative w-full max-w-md rounded-2xl overflow-hidden border border-[#e6edf4] bg-white/95 backdrop-blur-xl shadow-[0_25px_60px_-12px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#eef4f9] bg-gradient-to-r from-white/80 to-white/60">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-neutral-900 text-white inline-flex items-center justify-center text-[11px] font-semibold">ANP</div>
            <div className="leading-tight">
              <div className="text-[12px] font-medium text-neutral-800">Private Preview</div>
              <div className="text-[11px] text-neutral-500">Limited inventory • Premium residences</div>
            </div>
          </div>
          <button onClick={handleClose} aria-label="Close" className="h-8 w-8 inline-flex items-center justify-center rounded-md hover:bg-neutral-100">
            <X className="h-4 w-4 text-neutral-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4">
          <div className="space-y-2">
            <div className="rounded-lg bg-gradient-to-r from-white via-[#f7fbff] to-white border border-[#e6edf4] px-3 py-2 text-[11px] text-neutral-600">
              Be among the first to experience our high-ticket residences. Share details to receive a private briefing.
            </div>
            <div>
              <label className="block text-[11px] text-neutral-600 mb-1">Full Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Enter your name"
                className="w-full rounded-lg border border-[#e6edf4] bg-white/80 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-neutral-900/10"
              />
            </div>
            <div>
              <label className="block text-[11px] text-neutral-600 mb-1">Phone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="Enter your phone"
                inputMode="tel"
                className="w-full rounded-lg border border-[#e6edf4] bg-white/80 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-neutral-900/10"
              />
            </div>
            <div>
              <label className="block text-[11px] text-neutral-600 mb-1">Interested In</label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                required
                className="w-full rounded-lg border border-[#e6edf4] bg-white/80 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-neutral-900/10"
              >
                <option value="" disabled>
                  Select configuration
                </option>
                <option value="3 BHK · 1250–1350 Sq.Ft. · ₹ 2.7 Cr*">3 BHK — 1250–1350 Sq.Ft. — ₹ 2.7 Cr*</option>
                <option value="3 BHK Large · 1400–1450 Sq.Ft. · ₹ 3 Cr*">3 BHK Large — 1400–1450 Sq.Ft. — ₹ 3 Cr*</option>
                <option value="4 BHK · 1800–1850 Sq.Ft. · ₹ 4 Cr*">4 BHK — 1800–1850 Sq.Ft. — ₹ 4 Cr*</option>
                <option value="4 BHK Large · 2250–2350 Sq.Ft. · ₹ 5 Cr*">4 BHK Large — 2250–2350 Sq.Ft. — ₹ 5 Cr*</option>
              </select>
            </div>
            <label className="inline-flex items-center gap-2 text-[12px] text-neutral-700">
              <input
                type="checkbox"
                checked={waOptIn}
                onChange={(e) => setWaOptIn(e.target.checked)}
                className="h-4 w-4 rounded border-neutral-300"
              />
              I agree to be contacted on WhatsApp
            </label>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg border border-[#e6edf4] bg-white/80 px-3 py-2.5 text-sm text-neutral-800 hover:bg-white"
              >
                Not now
              </button>
              <button
                type="submit"
                disabled={!canSubmit}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm text-white",
                  canSubmit ? "bg-neutral-900 hover:bg-black" : "bg-neutral-300 cursor-not-allowed"
                )}
              >
                Enquire via WhatsApp
              </button>
            </div>
            <div className="flex items-center justify-between text-[11px] text-neutral-500 mt-1">
              <span className="inline-flex items-center gap-1"><IndianRupee className="h-3 w-3" /> Premium Segment</span>
              <span className="inline-flex items-center gap-1"><PhoneCall className="h-3 w-3" /> Concierge Support</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
