import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 items-start">
          {/* QR on top for mobile, right on desktop */}
          <div className="md:col-span-1 order-1 md:order-2 flex justify-center md:justify-end">
            <div className="w-28 h-28 border border-neutral-800 rounded-md bg-black/60 overflow-hidden">
              <Image
                src="/qr-image-anp-baner.jpg"
                alt="QR code for ANP Privado Hills"
                width={112}
                height={112}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
          <div className="md:col-span-3 order-2 md:order-1 text-center md:text-left">
            <h3 className="text-sm font-semibold text-white">RERA Information</h3>
            <div className="mt-2 space-y-1 text-sm text-white/80">
              <p>ANP Privado Hill</p>
              <p>RERA Number : P52100030318</p>
              <p>Nvin properties - A52400045912</p>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/60">
              Disclaimer: The content is for information purposes only and does not constitute an offer to avail of any service. Prices mentioned are subject to change without notice and properties mentioned are subject to availability. Images for representation purposes only.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-800 pt-6 flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <div className="text-xs text-white/60 text-center md:text-left">
            Copyright © 2025
          </div>
          <div className="md:ml-auto flex items-center gap-6 text-xs text-white/80">
            <a href="/privacy-policy" className="hover:text-white transition-colors">TERMS & CONDITIONS</a>
            <a href="/privacy-policy" className="hover:text-white transition-colors">PRIVACY POLICY</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
