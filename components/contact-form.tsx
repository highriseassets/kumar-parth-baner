"use client"

import type React from "react"
import { useState, useTransition } from "react"
import { CTAButton } from "@/components/ui/cta-button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { Phone, Send } from "lucide-react"
import { SectionHeading } from "./section-heading"

// Submits to Google Apps Script endpoint used by lead popup so entries reach the Excel sheet
async function submitInquiry(data: {
  name: string
  phone?: string
}) {
  const payload = {
    // Only the columns required in your sheet
    timestamp: new Date().toISOString(),
    name: data.name,
    phone: data.phone || "",
    requested: "", // no message/interest in this form
    source: "contact",
  }

  try {
    const url = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL
    if (url) {
      const body = new URLSearchParams(payload as Record<string, string>)
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body,
      })
      return { ok: true }
    } else {
      console.warn("NEXT_PUBLIC_APPS_SCRIPT_URL is not set; skipping Apps Script submission")
      return { ok: false }
    }
  } catch (err) {
    console.warn("Failed to submit to Apps Script", err)
    return { ok: false }
  }
}

export function ContactForm() {
  const { toast } = useToast()
  const [pending, startTransition] = useTransition()
  const [form, setForm] = useState({
    name: "",
    phone: "",
  })

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { name, phone } = form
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
    <section id="contact" aria-label="Private Inquiry" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Connect with ANP Baner Hills"
          subtitle="Share your details and our advisor will get in touch shortly."
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-5 md:gap-8">

          {/* Form */}
          <div className="md:col-span-3 md:col-start-2">
            <div className="rounded-2xl border border-[#cfe4f5] bg-white/60 backdrop-blur-sm p-4 md:p-6 max-w-xl mx-auto">
              <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm text-neutral-700">Full Name</label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="bg-white border-[#cfe4f5] placeholder:text-neutral-400"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm text-neutral-700">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                    <Input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      className="pl-9 bg-white border-[#cfe4f5] placeholder:text-neutral-400"
                    />
                  </div>
                </div>
                <div className="md:col-span-2 flex flex-col gap-3">
                  <div className="flex flex-col md:flex-row items-center md:justify-center gap-2 md:gap-3">
                    <CTAButton type="submit" disabled={pending} className="w-full md:w-auto">
                      <Send className="h-4 w-4 mr-2 text-[#9fd2f9]" />
                      <span className="bg-gradient-to-r from-white via-[#e6f3ff] to-[#9fd2f9] bg-clip-text text-transparent font-semibold">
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
