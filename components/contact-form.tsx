"use client"

import type React from "react"
import { useState, useTransition } from "react"
import { CTAButton } from "@/components/ui/cta-button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Phone, Send, MessageCircle, Mail, Calendar } from "lucide-react"
import { SectionHeading } from "./section-heading"

async function submitInquiry(data: {
  name: string
  phone?: string
  message?: string
}) {
  await new Promise((r) => setTimeout(r, 800))
  return { ok: true }
}

export function ContactForm() {
  const { toast } = useToast()
  const [pending, startTransition] = useTransition()
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  })

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { name } = form
    if (!name.trim()) {
      toast({
        title: "Missing information",
        description: "Please provide your name.",
        variant: "destructive",
      })
      return
    }
    startTransition(async () => {
      const res = await submitInquiry(form)
      if (res.ok) {
        toast({
          title: "Inquiry sent",
          description: "Our concierge team will be in touch shortly.",
        })
        setForm({ name: "", phone: "", message: "" })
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
          {/* Info panel */}
          <div className="md:col-span-2 order-2 md:order-none mt-6 md:mt-0">
            <div className="rounded-2xl border border-[#cfe4f5] bg-white/70 backdrop-blur-sm p-4 md:p-5">
              <div className="space-y-3 text-sm text-neutral-800">
                <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#6aaed6]" /> +91-90XX-XXX-XXX</p>
                <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#6aaed6]" /> sales@anpbanerhills.com</p>
                <p className="flex items-center gap-2"><Calendar className="h-4 w-4 text-[#6aaed6]" /> Mon–Sun, 10 AM – 7 PM</p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-neutral-700">
                <div className="rounded-md border border-[#cfe4f5] bg-white px-3 py-2">RERA Approved</div>
                <div className="rounded-md border border-[#cfe4f5] bg-white px-3 py-2">Hassle-free Visits</div>
                <div className="rounded-md border border-[#cfe4f5] bg-white px-3 py-2">Dedicated Concierge</div>
                <div className="rounded-md border border-[#cfe4f5] bg-white px-3 py-2">Prime Location</div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            <div className="rounded-2xl border border-[#cfe4f5] bg-white/60 backdrop-blur-sm p-4 md:p-6">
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
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      className="pl-9 bg-white border-[#cfe4f5] placeholder:text-neutral-400"
                    />
                  </div>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label htmlFor="message" className="text-sm text-neutral-700">Message</label>
                  <Textarea
                    id="message"
                    placeholder="Tell us your preferences..."
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="min-h-[110px] bg-white border-[#cfe4f5] placeholder:text-neutral-400"
                  />
                </div>
                <div className="md:col-span-2 flex flex-col gap-3">
                  <label className="inline-flex items-center gap-2 text-xs text-neutral-700">
                    <input type="checkbox" className="h-4 w-4 rounded border-[#cfe4f5]" />
                    I agree to receive updates on WhatsApp
                    <MessageCircle className="h-3.5 w-3.5 text-[#6aaed6]" />
                  </label>
                  <div>
                    <CTAButton type="submit" disabled={pending} className="w-full md:w-auto">
                      <Send className="h-4 w-4 mr-2 text-[#9fd2f9]" />
                      <span className="bg-gradient-to-r from-white via-[#e6f3ff] to-[#9fd2f9] bg-clip-text text-transparent font-semibold">
                        {pending ? "Sending..." : "Send Inquiry"}
                      </span>
                    </CTAButton>
                    <p className="mt-3 text-xs text-neutral-500">Your information is kept confidential and will never be shared.</p>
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
