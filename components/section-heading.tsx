import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
}) {
  return (
    <div className={cn("max-w-3xl mx-auto text-center", className)}>
      {eyebrow && <p className="text-xs tracking-[0.35em] text-neutral-700">{eyebrow.toUpperCase()}</p>}
      <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-neutral-900">{title}</h2>
      {subtitle && <p className="mt-4 text-neutral-700 md:text-lg">{subtitle}</p>}
    </div>
  )
}
