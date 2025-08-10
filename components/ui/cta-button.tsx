import { Button } from "@/components/ui/button"
import type { ComponentProps } from "react"

// Reusable CTA button to keep styling consistent across the landing page
export function CTAButton({ className = "", children, ...props }: ComponentProps<typeof Button>) {
  const base = "bg-black hover:bg-neutral-900 border border-[#cfe4f5]"
  return (
    <Button {...props} className={`${base} ${className}`}>
      {children}
    </Button>
  )
}
