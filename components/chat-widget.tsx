"use client"

import React, { useEffect, useState } from "react"
import { MessageCircle, X, ChevronRight, FileText, Ruler, IndianRupee, CheckCircle2, PhoneCall } from "lucide-react"
import { cn } from "@/lib/utils"

const quickOptions = [
  { key: "brochure", label: "Brochure", icon: FileText },
  { key: "site_plan", label: "Site Plan", icon: Ruler },
  { key: "pricing", label: "Pricing", icon: IndianRupee },
  { key: "availability", label: "Availability", icon: CheckCircle2 },
  { key: "schedule_call", label: "Schedule a Call", icon: PhoneCall },
]

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [waOptIn, setWaOptIn] = useState(true)
  const [interest, setInterest] = useState<string>("")
  const [vinodImgErr, setVinodImgErr] = useState(false)
  const [chaitaliImgErr, setChaitaliImgErr] = useState(false)
  const [agent, setAgent] = useState<"vinod" | "chaitali">("vinod")

  function reset() {
    setSelected(null)
    setName("")
    setPhone("")
    setWaOptIn(true)
    setInterest("")
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Build WhatsApp message to capture user data quickly
    const topic = quickOptions.find((o) => o.key === selected)?.label || "General"
    const msg = encodeURIComponent(
      `ANP Baner Hills – ${topic} enquiry\nName: ${name}\nPhone: ${phone}\nInterested In: ${interest || "—"}\nWhatsApp Opt-in: ${waOptIn ? "Yes" : "No"}`
    )
    const wa = `https://wa.me/?text=${msg}`
    window.open(wa, "_blank")
    setOpen(false)
    setTimeout(() => {
      reset()
    }, 400)
    try {
      localStorage.setItem("chat_submitted", "1")
    } catch {}
  }

  const canSubmit = name.trim().length > 1 && phone.trim().length >= 10 && !!selected

  // Choose a single visible agent and auto-open behaviour until submission
  // Alternate agent between sessions
  useEffect(() => {
    try {
      const last = localStorage.getItem("chat_last_agent") as "vinod" | "chaitali" | null
      const next = last === "vinod" ? "chaitali" : "vinod"
      setAgent(next || "vinod")
      localStorage.setItem("chat_last_agent", next || "vinod")
    } catch {}
  }, [])

  // Auto-open and re-open until user submits data
  useEffect(() => {
    let initial: number | undefined
    let interval: number | undefined
    try {
      const submitted = localStorage.getItem("chat_submitted") === "1"
      if (!submitted) {
        initial = window.setTimeout(() => setOpen(true), 3000)
        interval = window.setInterval(() => {
          const done = localStorage.getItem("chat_submitted") === "1"
          if (!done) {
            setOpen((v) => (v ? v : true))
          }
        }, 8000)
      }
    } catch {}
    return () => {
      if (initial) window.clearTimeout(initial)
      if (interval) window.clearInterval(interval)
    }
  }, [])

  const currentName = agent === "vinod" ? "Vinod" : "Chaitali"
  const displayName = agent === "vinod" ? "Mr. Vinod" : "Ms. Chaitali"
  const currentAvatar = agent === "vinod" ? "/avatars/vinod.jpg" : "/avatars/chaitali.jpg"
  const currentImgErr = agent === "vinod" ? vinodImgErr : chaitaliImgErr
  const setCurrentImgErr = agent === "vinod" ? setVinodImgErr : setChaitaliImgErr

  return (
    <>
      {/* Floating chat button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open live chat"
        className={cn(
          "fixed z-50 bottom-20 right-4 md:right-6 inline-flex h-12 w-12 items-center justify-center rounded-full",
          "bg-gradient-to-tr from-[#9fd2f9] to-black text-white shadow-lg shadow-black/10 ring-2 ring-white/20",
          "hover:brightness-110 transition"
        )}
      >
        <div className="relative">
          <MessageCircle className="h-5 w-5" />
          {/* online badge */}
          <span className="absolute -right-1 -top-1 inline-flex h-2.5 w-2.5 items-center justify-center">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
          </span>
        </div>
      </button>

      {/* Compact modal/panel */}
      {open && (
        <div className="fixed z-50 bottom-36 right-4 md:right-6 w-[88vw] max-w-[380px] bg-white/90 backdrop-blur-xl border border-[#e6edf4] rounded-2xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)] overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#eef4f9] bg-gradient-to-r from-white/80 to-white/60">
            <div className="flex items-center gap-2">
              {/* single agent avatar */}
              <div className="relative">
                <div className="h-7 w-7 rounded-full ring-2 ring-white overflow-hidden bg-neutral-200 flex items-center justify-center text-[10px] text-neutral-600">
                  {!currentImgErr ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={currentAvatar} alt={currentName} className="h-full w-full object-cover" onError={() => setCurrentImgErr(true)} />
                  ) : (
                    <span>{currentName.charAt(0)}</span>
                  )}
                </div>
                <span className="absolute -right-1 -bottom-1 inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
              </div>
              <div className="leading-tight">
                <div className="text-[12px] font-medium text-neutral-800">{displayName}</div>
                <div className="text-[11px] text-emerald-600">Online now</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-neutral-100"
              aria-label="Close"
            >
              <X className="h-4 w-4 text-neutral-500" />
            </button>
          </div>

          {!selected ? (
            <div className="p-3">
              {/* agent bubble */}
              <div className="flex items-start gap-2 mb-3">
                <div className="h-6 w-6 rounded-full overflow-hidden bg-neutral-200 flex items-center justify-center text-[10px] text-neutral-600">
                  {!currentImgErr ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={currentAvatar} alt={currentName} className="h-full w-full object-cover" />
                  ) : (
                    <span>{currentName.charAt(0)}</span>
                  )}
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-neutral-100 px-3 py-2.5 text-[13px] text-neutral-800 shadow-sm">
                  Hi! This is {displayName} from ANP Baner Hills. What would you like to explore?
                  <div className="mt-1 flex items-center gap-1 text-[10px] text-neutral-500">
                    <span className="inline-flex gap-0.5">
                      <span className="inline-block h-1 w-1 rounded-full bg-neutral-400 animate-bounce [animation-delay:-200ms]"></span>
                      <span className="inline-block h-1 w-1 rounded-full bg-neutral-400 animate-bounce"></span>
                      <span className="inline-block h-1 w-1 rounded-full bg-neutral-400 animate-bounce [animation-delay:200ms]"></span>
                    </span>
                    Typically replies in 2 mins
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {quickOptions.map((opt) => {
                  const isCall = opt.key === "schedule_call"
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setSelected(opt.key)}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3 h-10 text-sm",
                        isCall
                          ? "bg-black hover:bg-neutral-900 text-white border border-[#cfe4f5]"
                          : "border border-[#eef4f9] bg-white/80 text-neutral-800 hover:bg-white"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        {opt.icon && (
                          <opt.icon className={cn("h-4 w-4", isCall ? "text-[#9fd2f9]" : "text-neutral-500")} />
                        )}
                        {opt.label}
                      </span>
                      <ChevronRight className={cn("h-4 w-4", isCall ? "text-white/80" : "text-neutral-400")} />
                    </button>
                  )
                })}
              </div>
              <div className="mt-3 text-[12px] text-neutral-500">
                Select an option to continue
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-3">
              <div className="text-[12px] text-neutral-600 mb-2">
                {quickOptions.find((o) => o.key === selected)?.label}
              </div>
              <div className="space-y-2">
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
                <div className="rounded-lg bg-gradient-to-r from-white via-[#f7fbff] to-white border border-[#e6edf4] px-3 py-2.5 text-[11px] text-neutral-600">
                  Crafted for discerning buyers. Residences start in the premium segment with limited inventory.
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
                    onClick={() => setSelected(null)}
                    className="rounded-lg border border-[#e6edf4] bg-white/80 px-3 py-2.5 text-sm text-neutral-800 hover:bg-white"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm text-white",
                      canSubmit ? "bg-neutral-900 hover:bg-black" : "bg-neutral-300 cursor-not-allowed"
                    )}
                  >
                    Continue on WhatsApp
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      )}
    </>
  )
}
