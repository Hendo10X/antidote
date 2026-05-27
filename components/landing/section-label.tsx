import { cn } from "@/lib/utils"

export function SectionLabel({
  number,
  children,
  className,
}: {
  number: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex items-baseline gap-3 text-[10.5px] font-medium tracking-[0.22em] text-ink/55 uppercase",
        className,
      )}
    >
      <span className="font-sans font-semibold text-clay">{number}</span>
      <span>{children}</span>
    </div>
  )
}
