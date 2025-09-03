import React from "react"

export default function CallButton() {
  return (
    <a
      href="tel:+919226373744"
      aria-label="Call us at +91 92263 73744"
      className="fixed z-50 bottom-6 right-4 md:right-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-black shadow-lg shadow-black/20 ring-2 ring-white/10 hover:brightness-110 transition"
    >
      {/* Blue gradient phone icon */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        stroke="url(#callGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <linearGradient id="callGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8fd3ff" />
            <stop offset="100%" stopColor="#67b8ff" />
          </linearGradient>
        </defs>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.1 5.18 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.72c.12.9.32 1.77.6 2.61a2 2 0 0 1-.45 2.11L9.1 10.9a16 16 0 0 0 6 6l1.46-1.15a2 2 0 0 1 2.11-.45c.84.28 1.71.48 2.61.6A2 2 0 0 1 22 16.92z" />
        <path d="M14.05 9A5 5 0 0 1 17 12" />
        <path d="M14 5A9 9 0 0 1 19 10" />
      </svg>
    </a>
  )
}
