import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-[#cfe4f5] bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 items-start">
          {/* QR on top for mobile, right on desktop */}
          <div className="md:col-span-1 order-1 md:order-2 flex justify-center md:justify-end">
            <div className="w-28 h-28 border border-[#cfe4f5] rounded-md bg-white overflow-hidden">
              <Image
                src="/qr-image-anp-baner.jpg"
                alt="QR code for ANP Baner Hills"
                width={112}
                height={112}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
          <div className="md:col-span-3 order-2 md:order-1 text-center md:text-left">
            <h3 className="text-sm font-semibold text-neutral-900">RERA Information</h3>
            <div className="mt-2 space-y-1 text-sm text-neutral-700">
              <p>ANP Baner Hill</p>
              <p>RERA Number : P52100030318</p>
              <p>Nvin properties - A52400045912</p>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-neutral-600">
              Disclaimer: The content is for information purposes only and does not constitute an offer to avail of any service. Prices mentioned are subject to change without notice and properties mentioned are subject to availability. Images for representation purposes only.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-[#e6f3ff] pt-6 flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <div className="text-xs text-neutral-600 text-center md:text-left">
            Copyright © 2025
          </div>
          <div className="md:ml-auto flex items-center gap-6 text-xs text-neutral-700">
            <a href="/privacy-policy" className="hover:text-neutral-900 transition-colors">TERMS & CONDITIONS</a>
            <a href="/privacy-policy" className="hover:text-neutral-900 transition-colors">PRIVACY POLICY</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
