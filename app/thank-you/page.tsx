"use client"

import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

export default function ThankYouPage() {
  return (
    <main className="min-h-[80dvh] flex items-center justify-center bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_100%)] px-4">
      <div className="mx-auto max-w-xl text-center">
        <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-emerald-50 ring-1 ring-emerald-200 mb-4">
          <CheckCircle2 className="h-6 w-6 text-emerald-600" />
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold text-neutral-900">Thank you for your interest</h1>
        <p className="mt-2 text-neutral-700">
          Our concierge team will connect with you shortly with pricing, availability and a private preview.
        </p>
        <div className="mt-6 inline-flex items-center gap-3">
          <Link
            href="/"
            className="rounded-lg px-4 py-2.5 text-sm text-white bg-gradient-to-r from-[#8fd3ff] to-[#67b8ff] hover:from-[#9ad8ff] hover:to-[#74bfff]"
          >
            Back to Home
          </Link>
         
        </div>
      </div>
    </main>
  )
}
