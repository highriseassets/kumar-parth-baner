"use client"

import React, { useEffect, useState, useRef } from "react"
import { X, IndianRupee, PhoneCall, CheckCircle, MapPin } from "lucide-react"
import { cn, getClientIP } from "@/lib/utils"

export default function LeadPopup() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  // removed interest and waOptIn per requirement
  const [requested, setRequested] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const lastClosedRef = useRef<number | null>(null)
  const [nameWarn, setNameWarn] = useState("")
  const [phoneWarn, setPhoneWarn] = useState("")

  // Listen for chat opening to enforce mutual exclusivity
  useEffect(() => {
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent).detail || {}
      if (detail.chat_open === true) {
        setOpen(false)
        lastClosedRef.current = Date.now()
      }
    }
    window.addEventListener("anp-ui", handler as EventListener)
    return () => window.removeEventListener("anp-ui", handler as EventListener)
  }, [])

  // Reflect open state to storage + notify others
  useEffect(() => {
    try {
      localStorage.setItem("lead_open", open ? "1" : "0")
    } catch {}
    window.dispatchEvent(new CustomEvent("anp-ui", { detail: { lead_open: open } }))
  }, [open])

  // Helper to programmatically open the popup with a prefilled interest/context (e.g., a download request)
  function openWithInterest(prefill?: string) {
    if (prefill) setRequested(prefill)
    // close chat if opening lead
    try { localStorage.setItem("chat_open", "0") } catch {}
    window.dispatchEvent(new CustomEvent("anp-ui", { detail: { chat_open: false, lead_open: true } }))
    setOpen(true)
  }

  // Expose a tiny helper on window and listen to global download requests
  useEffect(() => {
    // window helper
    ;(window as any).anpLead = {
      open: (ctx?: string) => openWithInterest(ctx || "")
    }

    // listen for CustomEvent: anp-download { detail: { label: string } }
    const onDownload = (ev: Event) => {
      const detail = (ev as CustomEvent).detail || {}
      const label = String(detail.label || "")
      const low = label.toLowerCase()
      const allowed =
        low.includes("brochure") ||
        low.includes("amenities") ||
        low.includes("gallery") ||
        low.includes("plan")
      if (!allowed) return
      openWithInterest(label)
    }
    window.addEventListener("anp-download", onDownload as EventListener)

    // Delegate clicks for common download triggers
    const onDocClick = (e: Event) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      const el = (target.closest('[data-anp-download]')
        || target.closest('a[download]')
        || target.closest('a[href$=".pdf"]')
        || target.closest('[data-download]')) as HTMLElement | null
      if (!el) return
      const label = el.getAttribute('data-anp-download')
        || el.getAttribute('data-download')
        || el.getAttribute('aria-label')
        || (el as HTMLAnchorElement).href
        || el.textContent
        || 'Download'
      const low = label.toLowerCase()
      const allowed =
        low.includes('brochure') ||
        low.includes('amenities') ||
        low.includes('gallery') ||
        low.includes('plan')
      if (!allowed) return
      // stop the original navigation/download and show the lead form instead
      try { (e as MouseEvent).preventDefault() } catch {}
      try { (e as MouseEvent).stopPropagation() } catch {}
      openWithInterest(label.trim())
    }
    document.addEventListener('click', onDocClick, true)

    return () => {
      document.removeEventListener('click', onDocClick, true)
      window.removeEventListener("anp-download", onDownload as EventListener)
    }
  }, [])

  // Disable auto-open. Popup should open ONLY on specific intents (brochure/amenities/gallery).
  useEffect(() => {
    // no-op: intentional
    return () => {}
  }, [])

  const canSubmit = name.trim().length > 1 && phone.trim().length >= 10

  function handleClose() {
    setOpen(false)
    try {
      localStorage.setItem("lead_open", "0")
      window.dispatchEvent(new CustomEvent("anp-ui", { detail: { lead_open: false } }))
      lastClosedRef.current = Date.now()
      localStorage.setItem("lead_dismissed", "1")
    } catch {}
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    
    // Get client IP address
    const ipAddress = await getClientIP()
    
    const payload = {
      // Only the columns you requested
      timestamp: new Date().toISOString(),
      name,
      phone,
      requested: (requested || ""),
      source: 'lead popup',
      ip_address: ipAddress,
    } as Record<string, string>

    console.log('Lead popup - Client IP Address:', ipAddress)
    console.log('Lead popup - Sending payload to Apps Script:', payload)

    let sheetsSuccess = false
    let crmSuccess = false

    // Submit to Google Sheets (Apps Script)
    try {
      const url = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL
      if (url) {
        const body = new URLSearchParams(payload)
        await fetch(url, {
          method: 'POST',
          // Simple request (no preflight), Apps Script reads via e.parameter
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
      console.warn('Failed to submit to Apps Script', err)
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
        console.log('Lead popup - Successfully submitted to CRM')
      } else {
        console.warn('Lead popup - Failed to submit to CRM:', await response.text())
      }
    } catch (err) {
      console.warn('Lead popup - Failed to submit to CRM', err)
    }

    // Redirect to thank-you in the same tab after successful submission
    if (sheetsSuccess || crmSuccess) {
      setOpen(false)
      lastClosedRef.current = Date.now()
      try {
        localStorage.setItem("lead_open", "0")
        window.dispatchEvent(new CustomEvent("anp-ui", { detail: { lead_open: false } }))
        localStorage.setItem("lead_submitted", "1")
      } catch {}
      setSubmitting(false)
      try {
        // Small delay to ensure state is flushed, then redirect
        setTimeout(() => {
          window.location.href = "/thank-you"
        }, 100)
      } catch {}
    } else {
      console.error('Both Google Sheets and CRM submissions failed')
      setSubmitting(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-3">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onClick={handleClose} />
      <div className="relative w-full max-w-md rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-black via-[#0b0b0b] to-black text-white shadow-[0_35px_80px_-15px_rgba(0,0,0,0.7)]">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-gradient-to-r from-white/0 via-white/5 to-white/0">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-white/10 ring-1 ring-[#cfe9ff]/40 text-white inline-flex items-center justify-center text-[11px] font-semibold">ANP</div>
            <div className="leading-tight">
              <div className="text-[12px] font-semibold text-white">Private Preview</div>
              <div className="text-[11px] text-neutral-300">Limited inventory • Premium residences</div>
            </div>
          </div>
          <button onClick={handleClose} aria-label="Close" className="h-8 w-8 inline-flex items-center justify-center rounded-md hover:bg-white/10">
            <X className="h-4 w-4 text-neutral-300" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4">
          <div className="space-y-3">
            <div className="rounded-lg bg-gradient-to-r from-[#cfe9ff]/10 via-[#cfe9ff]/5 to-transparent border border-white/10 px-3 py-2 text-[11px] text-[#cfe9ff]">
              Be among the first to experience our luxury residences. Share details to receive a private briefing.
            </div>

            {requested && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-neutral-300">Requested:</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-[#cfe9ff]">
                  {requested}
                </span>
              </div>
            )}

            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
              <div className="text-[12px] font-semibold text-white mb-1">We promise</div>
              <div className="flex items-center justify-between gap-3 text-[12px] text-[#cfe9ff]">
                <span className="inline-flex items-center gap-2"><PhoneCall className="h-4 w-4 text-[#cfe9ff]" /> Instant call back</span>
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-[#cfe9ff]" /> Free site visit</span>
                <span className="inline-flex items-center gap-2"><IndianRupee className="h-4 w-4 text-[#cfe9ff]" /> Unmatched price</span>
              </div>
            </div>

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
            <div className="pt-1">
              <button
                type="submit"
                disabled={!canSubmit || submitting}
                className={cn(
                  "w-full rounded-lg px-3 py-2.5 text-sm text-white bg-gradient-to-r from-[#8fd3ff] to-[#67b8ff] hover:from-[#9ad8ff] hover:to-[#74bfff]",
                  (!canSubmit || submitting) && "from-neutral-600 to-neutral-600 cursor-not-allowed opacity-60",
                  submitting && "cursor-wait"
                )}
              >
                {submitting ? 'Submitting…' : 'Get Quote'}
              </button>
            </div>
            <div className="flex items-center justify-between text-[11px] text-neutral-400 mt-1">
              <span className="inline-flex items-center gap-1"><IndianRupee className="h-3 w-3 text-neutral-400" /> Premium Segment</span>
              <span className="inline-flex items-center gap-1"><PhoneCall className="h-3 w-3 text-neutral-400" /> Concierge Support</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
