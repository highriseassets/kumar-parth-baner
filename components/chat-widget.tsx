"use client"

import React, { useEffect, useState } from "react"
import { MessageCircle, X, ChevronRight, FileText, Ruler, IndianRupee, CheckCircle2, PhoneCall, Loader2 } from "lucide-react"
import { cn, getClientIP } from "@/lib/utils"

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
  const [nameWarn, setNameWarn] = useState("")
  const [phoneWarn, setPhoneWarn] = useState("")
  // removed waOptIn and interest per requirement
  const [vinodImgErr, setVinodImgErr] = useState(false)
  const [chaitaliImgErr, setChaitaliImgErr] = useState(false)
  const [agent, setAgent] = useState<"vinod" | "chaitali">("vinod")
  const [submitting, setSubmitting] = useState(false)

  function reset() {
    setSelected(null)
    setName("")
    setPhone("")
    // cleared removed fields
  }

  // Broadcast chat open/close and listen for lead popup state to enforce mutual exclusivity
  useEffect(() => {
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent).detail || {}
      if (detail.lead_open === true) {
        setOpen(false)
      }
    }
    window.addEventListener("anp-ui", handler as EventListener)
    return () => window.removeEventListener("anp-ui", handler as EventListener)
  }, [])

  // Reflect open state to storage + custom event
  useEffect(() => {
    try {
      localStorage.setItem("chat_open", open ? "1" : "0")
    } catch {}
    // inform other components in same window
    window.dispatchEvent(new CustomEvent("anp-ui", { detail: { chat_open: open } }))
  }, [open])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)

    try {
      // Get client IP address
      const ipAddress = await getClientIP()
      
      // Determine topic label from quick option selection
      const topic = quickOptions.find((o) => o.key === selected)?.label || "General"

      // Send lead to both Google Apps Script and CRM
      let sheetsSuccess = false
      let crmSuccess = false

      // Submit to Google Sheets (Apps Script)
      try {
        const url = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL
        if (url) {
          const payload = {
            // Only the columns required in your sheet
            timestamp: new Date().toISOString(),
            name,
            phone,
            requested: (topic || ""),
            source: 'chat',
            ip_address: ipAddress,
          } as Record<string, string>

          console.log('Chat widget - Sending payload to Apps Script:', payload)
          const body = new URLSearchParams(payload)
          await fetch(url, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
            },
            body
          })
          sheetsSuccess = true
        } else {
          console.warn('NEXT_PUBLIC_APPS_SCRIPT_URL is not set; skipping Apps Script submission')
        }
      } catch (err) {
        console.warn('Failed to submit chat to Apps Script', err)
      }

      // Submit to CRM
      try {
        const response = await fetch('/api/lead', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name,
            phone,
            ip_address: ipAddress,
          }),
        })
        
        if (response.ok) {
          crmSuccess = true
          console.log('Chat widget - Successfully submitted to CRM')
        } else {
          console.warn('Chat widget - Failed to submit to CRM:', await response.text())
        }
      } catch (err) {
        console.warn('Chat widget - Failed to submit to CRM', err)
      }

      // Close chat and reset after posting to both systems
      if (sheetsSuccess || crmSuccess) {
        setOpen(false)
        setTimeout(() => {
          reset()
        }, 400)
        try {
          localStorage.setItem("chat_submitted", "1")
        } catch {}
      } else {
        console.error('Both Google Sheets and CRM submissions failed')
      }
    } finally {
      setSubmitting(false)
      try {
        // Redirect to thank you page shortly after state settles
        setTimeout(() => {
          window.location.href = "/thank-you"
        }, 100)
      } catch {}
    }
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

  // Auto-open and re-open until user submits data. Do not open if lead popup is open.
  useEffect(() => {
    let initial: number | undefined
    let interval: number | undefined
    try {
      const submitted = localStorage.getItem("chat_submitted") === "1"
      if (!submitted) {
        initial = window.setTimeout(() => {
          const lead = localStorage.getItem("lead_open") === "1"
          if (!lead) setOpen(true)
        }, 5000)
        interval = window.setInterval(() => {
          const done = localStorage.getItem("chat_submitted") === "1"
          const lead = localStorage.getItem("lead_open") === "1"
          if (!done && !lead) setOpen((v) => (v ? v : true))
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
  const currentAvatar = agent === "vinod" ? "/avatars/vinod-avatar.png" : "/avatars/chaitali-avatar.png"
  const currentImgErr = agent === "vinod" ? vinodImgErr : chaitaliImgErr
  const setCurrentImgErr = agent === "vinod" ? setVinodImgErr : setChaitaliImgErr

  return (
    <>
      {/* Floating chat button */}
      <button
        type="button"
        onClick={() => {
          const next = !open
          // if trying to open chat, ask lead to close
          if (next) {
            try { localStorage.setItem("lead_open", "0") } catch {}
            window.dispatchEvent(new CustomEvent("anp-ui", { detail: { lead_open: false, chat_open: true } }))
          }
          setOpen(next)
        }}
        aria-label="Open live chat"
        className={cn(
          "fixed z-50 bottom-20 right-4 md:right-6 inline-flex h-12 w-12 items-center justify-center rounded-full",
          "bg-gradient-to-tr from-[#8fd3ff] to-[#67b8ff] text-black shadow-lg shadow-black/20 ring-2 ring-white/10",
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
        <div className="fixed z-50 bottom-36 right-4 md:right-6 w-[88vw] max-w-[380px] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-black via-[#0b0b0b] to-black text-white shadow-[0_25px_60px_-12px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/10 bg-gradient-to-r from-white/0 via-white/5 to-white/0">
            <div className="flex items-center gap-2">
              {/* single agent avatar */}
              <div className="relative">
                <div className="h-7 w-7 rounded-full ring-2 ring-[#cfe9ff]/40 overflow-hidden bg-white/10 flex items-center justify-center text-[10px] text-neutral-100">
                  {!currentImgErr ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={currentAvatar} alt={currentName} className="h-full w-full object-cover" onError={() => setCurrentImgErr(true)} />
                  ) : (
                    <span>{currentName.charAt(0)}</span>
                  )}
                </div>
                <span className="absolute -right-1 -bottom-1 inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white/30" />
              </div>
              <div className="leading-tight">
                <div className="text-[12px] font-semibold text-white">{displayName}</div>
                <div className="text-[11px] text-emerald-400">Online now</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-white/10"
              aria-label="Close"
            >
              <X className="h-4 w-4 text-neutral-300" />
            </button>
          </div>

          {!selected ? (
            <div className="p-3">
              {/* agent bubble */}
              <div className="flex items-start gap-2 mb-3">
                <div className="h-6 w-6 rounded-full overflow-hidden bg-white/10 ring-1 ring-white/20 flex items-center justify-center text-[10px] text-neutral-100">
                  {!currentImgErr ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={currentAvatar} alt={currentName} className="h-full w-full object-cover" />
                  ) : (
                    <span>{currentName.charAt(0)}</span>
                  )}
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/10 border border-white/10 px-3 py-2.5 text-[13px] text-white shadow-sm">
                  Hi! This is {displayName} from ANP Baner Hills. What would you like to explore?
                  <div className="mt-1 flex items-center gap-1 text-[10px] text-[#cfe9ff]">
                    <span className="inline-flex gap-0.5">
                      <span className="inline-block h-1 w-1 rounded-full bg-white/60 animate-bounce [animation-delay:-200ms]"></span>
                      <span className="inline-block h-1 w-1 rounded-full bg-white/60 animate-bounce"></span>
                      <span className="inline-block h-1 w-1 rounded-full bg-white/60 animate-bounce [animation-delay:200ms]"></span>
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
                          ? "bg-gradient-to-r from-[#8fd3ff] to-[#67b8ff] hover:from-[#9ad8ff] hover:to-[#74bfff] text-black border border-white/10"
                          : "border border-white/10 bg-white/5 text-white hover:bg-white/10"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        {opt.icon && (
                          <opt.icon className={cn("h-4 w-4", isCall ? "text-black" : "text-[#cfe9ff]")} />
                        )}
                        {opt.label}
                      </span>
                      <ChevronRight className={cn("h-4 w-4", isCall ? "text-white/80" : "text-neutral-300")} />
                    </button>
                  )
                })}
              </div>
              <div className="mt-3 text-[12px] text-[#cfe9ff]">
                Select an option to continue
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-3">
              <div className="text-[12px] text-[#cfe9ff] mb-2">
                {quickOptions.find((o) => o.key === selected)?.label}
              </div>
              <div className="space-y-2">
                <div>
                  <label className="block text-[11px] text-neutral-300 mb-1">Full Name</label>
                  <input
                    value={name}
                    onChange={(e) => {
                      const raw = e.target.value
                      const sanitized = raw.replace(/[^A-Za-z\s]/g, "")
                      setName(sanitized)
                      setNameWarn(raw !== sanitized ? "Only letters and spaces are allowed" : "")
                    }}
                    required
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-[#cfe9ff]/30 focus:border-[#cfe9ff]/40"
                  />
                  {nameWarn && (
                    <div className="mt-1 text-[11px] text-red-400">{nameWarn}</div>
                  )}
                </div>
                <div>
                  <label className="block text-[11px] text-neutral-300 mb-1">Phone</label>
                  <input
                    value={phone}
                    onChange={(e) => {
                      const raw = e.target.value
                      const sanitized = raw.replace(/\D/g, "")
                      setPhone(sanitized)
                      setPhoneWarn(raw !== sanitized ? "Digits only" : "")
                    }}
                    required
                    placeholder="Enter your phone"
                    inputMode="numeric"
                    maxLength={10}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-[#cfe9ff]/30 focus:border-[#cfe9ff]/40"
                  />
                  {phoneWarn && (
                    <div className="mt-1 text-[11px] text-red-400">{phoneWarn}</div>
                  )}
                </div>
                {/* Removed Interest selection per requirement */}
                <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2.5 text-[11px] text-[#cfe9ff]">
                  Crafted for discerning buyers. Residences start in the premium segment with limited inventory.
                </div>
                <div className="grid grid-cols-1 gap-2 pt-1">
                  <button
                    type="submit"
                    disabled={!canSubmit || submitting}
                    aria-busy={submitting}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm text-black bg-gradient-to-r from-[#8fd3ff] to-[#67b8ff] hover:from-[#9ad8ff] hover:to-[#74bfff] inline-flex items-center justify-center",
                      (!canSubmit || submitting) && "from-neutral-600 to-neutral-600 cursor-not-allowed opacity-60"
                    )}
                  >
                    {submitting ? (
                      <span className="inline-flex items-center">
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Submitting...
                      </span>
                    ) : (
                      "Inquire"
                    )}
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
