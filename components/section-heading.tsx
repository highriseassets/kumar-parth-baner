import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
  inverted = false,
  titleGradient = false,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
  inverted?: boolean
  titleGradient?: boolean
}) {
  return (
    <div className={cn("max-w-3xl mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "text-xs tracking-[0.35em]",
            inverted ? "text-white/80" : "text-neutral-700",
          )}
        >
          {eyebrow.toUpperCase()}
        </p>
      )}
      <h2
        className={cn(
          "mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold",
          titleGradient
            ? "bg-gradient-to-r from-[#d1a172] via-[#b66152] to-white bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]"
            : inverted
            ? "text-white"
            : "text-neutral-900",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-4 md:text-lg", inverted ? "text-white/80" : "text-neutral-700")}>{subtitle}</p>
      )}
    </div>
  )
}
