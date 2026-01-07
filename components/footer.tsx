import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-orange-100 bg-gradient-to-b from-white via-orange-50/20 to-orange-50/40">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 items-start">
          {/* QR on top for mobile, right on desktop */}
          <div className="md:col-span-1 order-1 md:order-2 flex justify-center md:justify-end">
            <div className="w-28 h-28 border border-orange-100 rounded-md bg-white shadow-md overflow-hidden">
              <Image
                src="/qr-image-anp-baner.jpg"
                alt="QR code for Kumar Parth"
                width={112}
                height={112}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
          <div className="md:col-span-3 order-2 md:order-1 text-center md:text-left">
            <h3 className="text-sm font-semibold text-orange-600">RERA Information</h3>
            <div className="mt-2 space-y-1 text-sm text-neutral-700">
              <p>Kumar Parth Towers</p>
              <p>C1 - P52100047987 (Dec 2027)</p>
              <p>C2 - P52100052945 (Mar 2028)</p>
              <p>C3 - PR1260002500333 (May 2030)</p>
              <p>Nvin properties - A52400045912</p>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-neutral-600">
              Disclaimer: The content is for information purposes only and does not constitute an offer to avail of any service. Prices mentioned are subject to change without notice and properties mentioned are subject to availability. Images for representation purposes only.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-orange-100 pt-6 flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <div className="text-xs text-neutral-500 text-center md:text-left">
            Copyright © 2025
          </div>
          <div className="md:ml-auto flex items-center gap-6 text-xs text-neutral-600">
            <a href="/privacy-policy" className="hover:text-orange-400 transition-colors font-medium">TERMS & CONDITIONS</a>
            <a href="/privacy-policy" className="hover:text-orange-400 transition-colors font-medium">PRIVACY POLICY</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
