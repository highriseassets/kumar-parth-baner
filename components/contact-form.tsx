"use client"

import type React from "react"
import { useState, useTransition } from "react"
import { CTAButton } from "@/components/ui/cta-button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { Phone, Send } from "lucide-react"
import { SectionHeading } from "./section-heading"
import { getClientIP } from "@/lib/utils"

// Submits to both Google Apps Script and CRM
async function submitInquiry(data: {
  name: string
  phone?: string
}) {
  // Get client IP address
  const ipAddress = await getClientIP()
  
  const payload = {
    // Only the columns you requested
    timestamp: new Date().toISOString(),
    name: data.name,
    phone: data.phone || "",
    requested: "", // no message/interest in this form
    source: "contact",
    ip_address: ipAddress,
  } as Record<string, string>

  console.log('Contact form - Client IP Address:', ipAddress)
  console.log('Contact form - Sending payload to Apps Script:', payload)

  let sheetsSuccess = false
  let crmSuccess = false

  // Submit to Google Sheets (Apps Script)
  try {
    const url = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL
    if (url) {
      const body = new URLSearchParams(payload)
      await fetch(url, {
        method: "POST",
        // Simple request (no preflight), Apps Script reads via e.parameter
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body,
      })
      sheetsSuccess = true
    } else {
      console.warn("NEXT_PUBLIC_APPS_SCRIPT_URL is not set; skipping Apps Script submission")
    }
  } catch (err) {
    console.warn("Failed to submit to Apps Script", err)
  }

  // Submit to CRM
  try {
    const response = await fetch('/api/lead', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        phone: data.phone || "",
        ip_address: ipAddress,
      }),
    })
    
    if (response.ok) {
      crmSuccess = true
      console.log('Contact form - Successfully submitted to CRM')
    } else {
      console.warn('Contact form - Failed to submit to CRM:', await response.text())
    }
  } catch (err) {
    console.warn('Contact form - Failed to submit to CRM', err)
  }

  // Return success if at least one submission worked
  return { ok: sheetsSuccess || crmSuccess }
}

export function ContactForm() {
  const { toast } = useToast()
  const [pending, startTransition] = useTransition()
  const [form, setForm] = useState({
    name: "",
    phone: "",
  })
  const [nameWarn, setNameWarn] = useState("")
  const [phoneWarn, setPhoneWarn] = useState("")

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { name } = form
    const phone = form.phone.replace(/\D/g, "")
    if (!name.trim() || (phone && phone.trim().length < 10)) {
      toast({
        title: "Missing information",
        description: "Please provide your name and a valid phone number.",
        variant: "destructive",
      })
      return
    }
    startTransition(async () => {
      const res = await submitInquiry({ name, phone })
      if (res.ok) {
        setForm({ name: "", phone: "" })
        // Redirect to thank-you page
        try {
          setTimeout(() => {
            window.location.href = "/thank-you"
          }, 100)
        } catch {}
      } else {
        toast({
          title: "Something went wrong",
          description: "Please try again or contact us directly.",
          variant: "destructive",
        })
      }
    })
  }

  return (
    <section id="contact" aria-label="Private Inquiry" className="py-16 md:py-24 bg-gradient-to-b from-white via-orange-50/30 to-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Connect with Kumar Parth Towers"
          subtitle="Share your details and our advisor will get in touch shortly."
          titleGradient
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-5 md:gap-8">

          {/* Form */}
          <div className="md:col-span-3 md:col-start-2">
            <div className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white via-orange-50/20 to-white backdrop-blur-sm p-4 md:p-6 max-w-xl mx-auto shadow-xl">
              <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm text-neutral-700 font-medium">Full Name</label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    required
                    value={form.name}
                    onChange={(e) => {
                      const raw = e.target.value
                      const sanitized = raw.replace(/[^A-Za-z\s]/g, "")
                      setForm((f) => ({ ...f, name: sanitized }))
                      setNameWarn(raw !== sanitized ? "Only letters and spaces are allowed" : "")
                    }}
                    className="bg-white border-orange-100 text-neutral-900 placeholder:text-neutral-400 focus:border-orange-300 focus:ring-orange-300"
                  />
                  {nameWarn && (
                    <div className="text-xs text-red-500">{nameWarn}</div>
                  )}
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm text-neutral-700 font-medium">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-orange-400" />
                    <Input
                      id="phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={(e) => {
                        const raw = e.target.value
                        const sanitized = raw.replace(/\D/g, "")
                        setForm((f) => ({ ...f, phone: sanitized }))
                        setPhoneWarn(raw !== sanitized ? "Digits only" : "")
                      }}
                      className="pl-9 bg-white border-orange-100 text-neutral-900 placeholder:text-neutral-400 focus:border-orange-300 focus:ring-orange-300"
                    />
                    {phoneWarn && (
                      <div className="mt-1 pl-9 text-xs text-red-500">{phoneWarn}</div>
                    )}
                  </div>
                </div>
                <div className="md:col-span-2 flex flex-col gap-3">
                  <div className="flex flex-col md:flex-row items-center md:justify-center gap-2 md:gap-3">
                    <CTAButton type="submit" disabled={pending} className="w-full md:w-auto">
                      <Send className="h-4 w-4 mr-2 text-amber-300" />
                      <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-300 bg-clip-text text-transparent font-semibold">
                        {pending ? "Sending..." : "Send Inquiry"}
                      </span>
                    </CTAButton>
                    <p className="text-xs text-neutral-500 text-center md:text-left">Your information is kept confidential and will never be shared.</p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
